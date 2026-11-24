/*
 * @FileDesc: 定时任务队列服务
 */

import { InjectQueue } from "@nestjs/bullmq"
import { Injectable } from "@nestjs/common"

import { QUEUE_NAME } from "./job-queue.constant"

import type { TQueueJobData } from "./job-queue.type"
import type { SysJob } from "@/prisma/client"
import type { Queue } from "bullmq"

/** 定时任务队列服务 */
@Injectable()
export class JobQueueService {

    /** 队列 */
    @InjectQueue(QUEUE_NAME)
    private readonly queue: Queue<TQueueJobData>

    /**
     * 同步任务调度器列表
     *
     * @param {SysJob[]} jobs 定时任务列表
     * @returns {Promise<void>}
     */
    public async syncJobSchedulers (jobs: SysJob[]): Promise<void> {

        const expectedJobSchedulerIds = new Set(jobs.map(job => this.getJobSchedulerId(job.id)))

        const jobSchedulers = await this.queue.getJobSchedulers(0, -1)
        const staleJobSchedulers = jobSchedulers.filter(jobScheduler => !expectedJobSchedulerIds.has(jobScheduler.key))

        await Promise.all([
            ...staleJobSchedulers.map(staleJobScheduler => this.queue.removeJobScheduler(staleJobScheduler.key)),
            ...jobs.map(job => this.upsertJobScheduler(job))
        ])

    }

    /**
     * 添加或更新任务调度器
     *
     * @param {SysJob} job 定时任务
     * @returns {Promise<void>}
     */
    public async upsertJobScheduler (job: SysJob): Promise<void> {

        await this.queue.upsertJobScheduler(
            this.getJobSchedulerId(job.id),
            { pattern: job.cronExpression },
            { name: job.invokeTarget, data: this.buildQueueJobData(job) }
        )

    }

    /**
     * 移除任务调度器
     *
     * @param {number} jobId 定时任务 ID
     * @returns {Promise<void>}
     */
    public async removeJobScheduler (jobId: number): Promise<void> {

        await this.queue.removeJobScheduler(this.getJobSchedulerId(jobId))

    }

    /**
     * 是否存在任务
     *
     * @param {number} jobId 定时任务 ID
     * @returns {Promise<boolean>} 是否存在任务
     */
    public async hasJob (jobId: number): Promise<boolean> {

        const job = await this.queue.getJob(this.getJobId(jobId))
        return !!job

    }

    /**
     * 添加任务
     *
     * @param {SysJob} job 定时任务
     * @returns {Promise<void>}
     */
    public async addJob (job: SysJob): Promise<void> {

        await this.queue.add(job.invokeTarget, this.buildQueueJobData(job), {
            jobId: this.getJobId(job.id),
            removeOnComplete: true,
            removeOnFail: true
        })

    }

    /**
     * 构建队列任务数据
     *
     * @param {SysJob} job 定时任务
     * @returns {TQueueJobData} 队列任务数据
     */
    private buildQueueJobData (job: SysJob): TQueueJobData {

        const { id, name, invokeTarget, isSystem } = job
        return { id, name, invokeTarget, isSystem }

    }

    /**
     * 获取任务调度器 ID
     *
     * @param {number} jobId 定时任务 ID
     * @returns {string} 任务调度器 ID
     */
    private getJobSchedulerId (jobId: number): string {

        return `job-scheduler-${jobId}`

    }

    /**
     * 获取任务 ID
     *
     * @param {number} jobId 定时任务 ID
     * @returns {string} 任务 ID
     */
    private getJobId (jobId: number): string {

        return `job-${jobId}`

    }

}
