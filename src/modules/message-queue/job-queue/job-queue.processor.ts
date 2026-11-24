/*
 * @FileDesc: 定时任务队列处理器
 */

import { Processor, WorkerHost } from "@nestjs/bullmq"
import { forwardRef, Inject } from "@nestjs/common"
import { InjectPinoLogger } from "nestjs-pino"

import { DEFAULT_WORKER_OPTIONS } from "../../core"
import { JobService, JobLogService } from "../../scheduler"

import { QUEUE_NAME } from "./job-queue.constant"

import type { TQueueJobData } from "./job-queue.type"
import type { Job } from "bullmq"
import type { PinoLogger } from "nestjs-pino"

/** 定时任务队列处理器 */
@Processor(QUEUE_NAME, DEFAULT_WORKER_OPTIONS)
export class JobQueueProcessor extends WorkerHost {

    /** 日志记录器 */
    @InjectPinoLogger(JobQueueProcessor.name)
    private readonly logger: PinoLogger

    /** 定时任务服务 */
    @Inject(forwardRef(() => JobService))
    private readonly jobService: TWrapper<JobService>

    /** 定时任务日志服务 */
    @Inject(JobLogService)
    private readonly jobLogService: JobLogService

    /**
     * 处理任务
     *
     * @param {Job<TQueueJobData>} job 任务
     * @returns {Promise<void>}
     */
    public async process (job: Job<TQueueJobData>): Promise<void> {

        const { data } = job
        const { id: jobId, invokeTarget, name, isSystem } = data
        const executedAt = new Date()

        try {

            const handler = this.jobService.getHandler(invokeTarget)
            if (!handler) {

                throw new Error("调用目标未注册")

            }
            await handler()
            this.jobLogService.create({
                jobId,
                name,
                invokeTarget,
                isSystem,
                isSuccess: true,
                message: "执行成功",
                executedAt
            })

        }
        catch (error) {

            this.jobLogService.create({
                jobId,
                name,
                invokeTarget,
                isSystem,
                isSuccess: false,
                message: (error as Error).message || "执行失败",
                exceptionInfo: (error as Error).stack,
                executedAt
            })
            this.logger.error({ job: data, error }, "Job processing failed")
            throw error

        }

    }

}
