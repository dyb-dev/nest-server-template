/*
 * @FileDesc: 定时任务服务
 */

import { forwardRef, Inject, Injectable } from "@nestjs/common"
import { DiscoveryService, MetadataScanner, Reflector } from "@nestjs/core"
import { Transactional } from "@nestjs-cls/transactional"

import { Job, JOB_KEY } from "@/decorators"
import { PaginationResponseDto } from "@/dtos"
import { BusinessLogicException } from "@/exceptions"
import { isCronExpression } from "@/utils"

import { DatabaseService } from "../../core"
import { JobQueueService } from "../../message-queue"

import {
    CreateRequestDto,
    UpdateRequestDto,
    UpdateStatusRequestDto,
    GetListRequestDto,
    GetPageListRequestDto,
    GetDetailRequestDto,
    DeleteRequestDto,
    BatchDeleteRequestDto,
    RunRequestDto
} from "./job.dto"
import { JobRepository } from "./job.repository"

import type { SysJob, Prisma } from "@/prisma/client"
import type { OnModuleInit } from "@nestjs/common"
import type { TransactionalAdapterPrisma } from "@nestjs-cls/transactional-adapter-prisma"
import type { Request } from "express"

/** 定时任务服务 */
@Injectable()
export class JobService implements OnModuleInit {

    /** 定时任务仓储 */
    @Inject(JobRepository)
    private readonly jobRepository: JobRepository

    /** 发现服务 */
    @Inject(DiscoveryService)
    private readonly discoveryService: DiscoveryService

    /** 元数据扫描器 */
    @Inject(MetadataScanner)
    private readonly metadataScanner: MetadataScanner

    /** 反射器 */
    @Inject(Reflector)
    private readonly reflector: Reflector

    /** 定时任务队列服务 */
    @Inject(forwardRef(() => JobQueueService))
    private readonly jobQueueService: TWrapper<JobQueueService>

    /** invokeTarget → 定时任务处理函数 映射表 */
    private readonly invokeTargetHandlerMap = new Map<string, () => void | Promise<void>>()

    /** HOOKS: 模块初始化 */
    public async onModuleInit (): Promise<void> {

        this.registerHandlers()
        await this.initJobSchedulers()

    }

    /**
     * 获取定时任务列表
     *
     * @param {GetListRequestDto} params 查询参数
     * @returns {Promise<SysJob[]>} 定时任务列表
     */
    public async getList (params: GetListRequestDto): Promise<SysJob[]> {

        const where = this.buildQueryWhere(params)
        const data = await this.jobRepository.findMany({ where })

        return data

    }

    /**
     * 获取分页定时任务列表
     *
     * @param {GetPageListRequestDto} params 查询参数
     * @returns {Promise<PaginationResponseDto<SysJob>>} 定时任务列表和总数
     */
    public async getPageList (params: GetPageListRequestDto): Promise<PaginationResponseDto<SysJob>> {

        const { page, pageSize, ...restParams } = params

        const where = this.buildQueryWhere(restParams)
        const skip = (page - 1) * pageSize
        const take = pageSize

        const data = await this.jobRepository.findManyByPage(skip, take, { where })

        return data

    }

    /**
     * 获取定时任务详情
     *
     * @param {GetDetailRequestDto} params 查询参数
     * @returns {Promise<SysJob>} 定时任务详情
     */
    public async getDetail (params: GetDetailRequestDto): Promise<SysJob> {

        const data = await this.checkJobExists(params.id)

        return data

    }

    /**
     * 获取可用的调用目标列表
     *
     * @returns {Promise<string[]>} 可用的调用目标列表
     */
    public async getAvailableInvokeTargetList (): Promise<string[]> {

        const allKeys = Array.from(this.invokeTargetHandlerMap.keys())
        const jobs = await this.jobRepository.findMany()
        const usedKeys = jobs.map(job => job.invokeTarget)
        const data = allKeys.filter(key => !usedKeys.includes(key))

        return data

    }

    /**
     * 创建定时任务
     *
     * @param {CreateRequestDto} params 创建参数
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Transactional<TransactionalAdapterPrisma<DatabaseService>>()
    public async create (params: CreateRequestDto, user: Request["user"]): Promise<void> {

        await this.checkNameNotExists(params.name)
        await this.checkInvokeTargetNotExists(params.invokeTarget)
        this.checkInvokeTargetRegistered(params.invokeTarget)

        const job = await this.jobRepository.create({
            ...params,
            createdBy: user?.username
        })

        job.isActive && await this.jobQueueService.upsertJobScheduler(job)

    }

    /**
     * 更新定时任务
     *
     * @param {UpdateRequestDto} params 更新参数
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Transactional<TransactionalAdapterPrisma<DatabaseService>>()
    public async update (params: UpdateRequestDto, user: Request["user"]): Promise<void> {

        const existingJob = await this.checkJobExists(params.id)

        const isNameChanged = params.name !== existingJob.name
        const isInvokeTargetChanged = params.invokeTarget !== existingJob.invokeTarget

        if (existingJob.isSystem && (isNameChanged || isInvokeTargetChanged)) {

            throw new BusinessLogicException("系统任务的名称和调用目标不允许修改")

        }

        if (isNameChanged) {

            await this.checkNameNotExists(params.name)

        }

        if (isInvokeTargetChanged) {

            await this.checkInvokeTargetNotExists(params.invokeTarget)
            this.checkInvokeTargetRegistered(params.invokeTarget)

        }

        const { id, ...updateData } = params

        const updatedJob = await this.jobRepository.updateById(id, {
            ...updateData,
            updatedBy: user?.username
        })

        updatedJob.isActive
            ? await this.jobQueueService.upsertJobScheduler(updatedJob)
            : await this.jobQueueService.removeJobScheduler(updatedJob.id)

    }

    /**
     * 更新定时任务状态
     *
     * @param {UpdateStatusRequestDto} params 更新参数
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Transactional<TransactionalAdapterPrisma<DatabaseService>>()
    public async updateStatus (params: UpdateStatusRequestDto, user: Request["user"]): Promise<void> {

        await this.checkJobExists(params.id)

        const updatedJob = await this.jobRepository.updateById(params.id, {
            isActive: params.isActive,
            updatedBy: user?.username
        })

        updatedJob.isActive
            ? await this.jobQueueService.upsertJobScheduler(updatedJob)
            : await this.jobQueueService.removeJobScheduler(updatedJob.id)

    }

    /**
     * 删除定时任务
     *
     * @param {DeleteRequestDto} params 删除参数
     * @returns {Promise<void>}
     */
    @Transactional<TransactionalAdapterPrisma<DatabaseService>>()
    public async delete (params: DeleteRequestDto): Promise<void> {

        const job = await this.checkJobExists(params.id)

        if (job.isSystem) {

            throw new BusinessLogicException("系统内置任务不允许删除")

        }

        await this.jobRepository.deleteById(params.id)
        await this.jobQueueService.removeJobScheduler(params.id)

    }

    /**
     * 批量删除定时任务
     *
     * @param {BatchDeleteRequestDto} params 批量删除参数
     * @returns {Promise<void>}
     */
    @Transactional<TransactionalAdapterPrisma<DatabaseService>>()
    public async batchDelete (params: BatchDeleteRequestDto): Promise<void> {

        const jobs = await this.jobRepository.findMany({
            where: { id: { in: params.ids } }
        })

        if (jobs.length !== params.ids.length) {

            throw new BusinessLogicException("部分定时任务不存在")

        }

        const hasSystemJob = jobs.some(job => job.isSystem)
        if (hasSystemJob) {

            throw new BusinessLogicException("不能删除系统任务")

        }

        await this.jobRepository.deleteMany({ where: { id: { in: params.ids } } })
        await Promise.all(params.ids.map(id => this.jobQueueService.removeJobScheduler(id)))

    }

    /**
     * 执行定时任务
     *
     * @param {RunRequestDto} params 执行参数
     * @returns {Promise<void>}
     */
    public async run (params: RunRequestDto): Promise<void> {

        const job = await this.checkJobExists(params.id)

        if (await this.jobQueueService.hasJob(params.id)) {

            throw new BusinessLogicException("定时任务正在执行中")

        }

        await this.jobQueueService.addJob(job)

    }

    /**
     * 获取定时任务处理函数
     *
     * @param {string} invokeTarget 调用目标
     * @returns {(() => void | Promise<void>) | undefined} 定时任务处理函数
     */
    public getHandler (invokeTarget: string): (() => void | Promise<void>) | undefined {

        return this.invokeTargetHandlerMap.get(invokeTarget)

    }

    /**
     * 构建查询条件
     *
     * @param {GetListRequestDto} params 查询参数
     * @returns {Prisma.SysJobWhereInput} 查询条件
     */
    private buildQueryWhere (params: GetListRequestDto): Prisma.SysJobWhereInput {

        const { name, isSystem, isActive } = params

        return {
            ...name && { name: { contains: name } },
            ...isSystem !== void 0 && { isSystem },
            ...isActive !== void 0 && { isActive }
        }

    }

    /**
     * 检查定时任务是否存在
     *
     * @param {number} id 任务ID
     * @returns {Promise<SysJob>} 任务信息
     * @throws {BusinessLogicException} 任务不存在时抛出异常
     */
    private async checkJobExists (id: number): Promise<SysJob> {

        const job = await this.jobRepository.findById(id)
        if (!job) {

            throw new BusinessLogicException("定时任务不存在")

        }
        return job

    }

    /**
     * 检查名称是否不存在
     *
     * @param {string} name 名称
     * @returns {Promise<void>}
     * @throws {BusinessLogicException} 名称已存在时抛出异常
     */
    private async checkNameNotExists (name: string): Promise<void> {

        const exists = await this.jobRepository.exists({ name })
        if (exists) {

            throw new BusinessLogicException("定时任务名称已存在")

        }

    }

    /**
     * 检查调用目标是否不存在
     *
     * @param {string} invokeTarget 调用目标
     * @returns {Promise<void>}
     * @throws {BusinessLogicException} 调用目标已存在时抛出异常
     */
    private async checkInvokeTargetNotExists (invokeTarget: string): Promise<void> {

        const exists = await this.jobRepository.exists({ invokeTarget })
        if (exists) {

            throw new BusinessLogicException("调用目标已存在")

        }

    }

    /**
     * 检查调用目标是否已注册
     *
     * @param {string} invokeTarget 调用目标
     * @throws {BusinessLogicException} 调用目标未注册时抛出异常
     */
    private checkInvokeTargetRegistered (invokeTarget: string): void {

        if (!this.invokeTargetHandlerMap.has(invokeTarget)) {

            throw new BusinessLogicException("调用目标未注册")

        }

    }

    /**
     * 注册定时任务处理函数集合
     *
     * @returns {void}
     */
    private registerHandlers (): void {

        const providers = this.discoveryService.getProviders()

        for (const provider of providers) {

            const { instance } = provider

            if (!instance || typeof instance !== "object") {

                continue

            }

            const prototype = Object.getPrototypeOf(instance)
            const methodNames = this.metadataScanner.getAllMethodNames(prototype)

            for (const methodName of methodNames) {

                const invokeTarget = this.reflector.get<string>(JOB_KEY, prototype[methodName])
                if (!invokeTarget) {

                    continue

                }
                if (!provider.isDependencyTreeStatic()) {

                    throw new Error(
                        `@${Job.name} can only be applied to singleton providers, but ${instance.constructor.name} is not a singleton provider`
                    )

                }
                if (this.invokeTargetHandlerMap.has(invokeTarget)) {

                    throw new Error(
                        `@${Job.name}("${invokeTarget}") can only be registered once, but it has been registered multiple times`
                    )

                }
                this.invokeTargetHandlerMap.set(invokeTarget, instance[methodName].bind(instance))

            }

        }

    }

    /**
     * 初始化任务调度器列表
     *
     * @returns {Promise<void>}
     */
    private async initJobSchedulers (): Promise<void> {

        const jobs = await this.jobRepository.findMany()
        this.checkJobsInvokeTargetRegistered(jobs)
        this.checkJobsCronExpressionValid(jobs)
        await this.jobQueueService.syncJobSchedulers(jobs.filter(job => job.isActive))

    }

    /**
     * 检查定时任务列表的调用目标是否都已注册
     *
     * @param {SysJob[]} jobs 定时任务列表
     * @throws {Error} 存在未注册的调用目标定时任务时抛出异常
     */
    private checkJobsInvokeTargetRegistered (jobs: SysJob[]): void {

        const unregisteredInvokeTargetJobs = jobs.filter(job => !this.invokeTargetHandlerMap.has(job.invokeTarget))
        if (unregisteredInvokeTargetJobs.length > 0) {

            throw new Error(
                `Invoke target ${unregisteredInvokeTargetJobs.map(job => job.invokeTarget).join(", ")} is not registered with @${Job.name}`
            )

        }

    }

    /**
     * 检查定时任务列表的 Cron 表达式是否都合法
     *
     * @param {SysJob[]} jobs 定时任务列表
     * @throws {Error} 存在 Cron 表达式不合法的定时任务时抛出异常
     */
    private checkJobsCronExpressionValid (jobs: SysJob[]): void {

        const invalidCronExpressionJobs = jobs.filter(job => !isCronExpression(job.cronExpression))
        if (invalidCronExpressionJobs.length > 0) {

            throw new Error(`Cron expression ${invalidCronExpressionJobs.map(job => job.cronExpression).join(", ")} is invalid`)

        }

    }

}
