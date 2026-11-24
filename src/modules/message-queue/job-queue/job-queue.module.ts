/*
 * @FileDesc: 定时任务队列模块
 */

import { BullModule } from "@nestjs/bullmq"
import { forwardRef, Module } from "@nestjs/common"

import { JobModule, JobLogModule } from "../../scheduler"

import { QUEUE_NAME } from "./job-queue.constant"
import { JobQueueProcessor } from "./job-queue.processor"
import { JobQueueService } from "./job-queue.service"

/** 定时任务队列模块 */
@Module({
    imports: [BullModule.registerQueue({ name: QUEUE_NAME }), forwardRef(() => JobModule), JobLogModule],
    providers: [JobQueueService, JobQueueProcessor],
    exports: [JobQueueService]
})
export class JobQueueModule {}
