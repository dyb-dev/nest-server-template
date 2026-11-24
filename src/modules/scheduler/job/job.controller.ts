/*
 * @FileDesc: 定时任务控制器
 */

import { Body, Query, Inject } from "@nestjs/common"

import { Controller, Post, Get, Permission, User } from "@/decorators"
import { PaginationResponseDto } from "@/dtos"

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
import { JobService } from "./job.service"

import type { SysJob } from "@/prisma/client"
import type { Request } from "express"

/** 定时任务控制器 */
@Controller()
export class JobController {

    /** 定时任务服务 */
    @Inject(JobService)
    private readonly jobService: JobService

    /**
     * 获取定时任务列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<SysJob[]>} 定时任务列表
     */
    @Permission("system:job:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<SysJob[]> {

        const data = await this.jobService.getList(query)

        return data

    }

    /**
     * 获取分页定时任务列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<SysJob>>} 定时任务列表和总数
     */
    @Permission("system:job:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<SysJob>> {

        const data = await this.jobService.getPageList(query)

        return data

    }

    /**
     * 获取定时任务详情
     *
     * @param {GetDetailRequestDto} query 查询参数
     * @returns {Promise<SysJob>} 定时任务详情
     */
    @Permission("system:job:read")
    @Get()
    public async getDetail (@Query() query: GetDetailRequestDto): Promise<SysJob> {

        const data = await this.jobService.getDetail(query)

        return data

    }

    /**
     * 获取可用的调用目标列表
     *
     * @returns {Promise<string[]>} 可用的调用目标列表
     */
    @Permission("system:job:read")
    @Get()
    public async getAvailableInvokeTargetList (): Promise<string[]> {

        const data = await this.jobService.getAvailableInvokeTargetList()

        return data

    }

    /**
     * 创建定时任务
     *
     * @param {CreateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:job:create")
    @Post()
    public async create (@Body() body: CreateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.jobService.create(body, user)

    }

    /**
     * 更新定时任务
     *
     * @param {UpdateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:job:update")
    @Post()
    public async update (@Body() body: UpdateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.jobService.update(body, user)

    }

    /**
     * 更新定时任务状态
     *
     * @param {UpdateStatusRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:job:update")
    @Post()
    public async updateStatus (@Body() body: UpdateStatusRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.jobService.updateStatus(body, user)

    }

    /**
     * 删除定时任务
     *
     * @param {DeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:job:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto): Promise<void> {

        await this.jobService.delete(body)

    }

    /**
     * 批量删除定时任务
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:job:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto): Promise<void> {

        await this.jobService.batchDelete(body)

    }

    /**
     * 执行定时任务
     *
     * @param {RunRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:job:run")
    @Post()
    public async run (@Body() body: RunRequestDto): Promise<void> {

        await this.jobService.run(body)

    }

}
