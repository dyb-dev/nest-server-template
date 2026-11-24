/*
 * @FileDesc: 定时任务模块
 */

import { forwardRef, Module } from "@nestjs/common"
import { DiscoveryModule } from "@nestjs/core"

import { JobQueueModule } from "../../message-queue"

import { JobController } from "./job.controller"
import { JobRepository } from "./job.repository"
import { JobService } from "./job.service"

/** 定时任务模块 */
@Module({
    imports: [DiscoveryModule, forwardRef(() => JobQueueModule)],
    controllers: [JobController],
    providers: [JobRepository, JobService],
    exports: [JobService]
})
export class JobModule {}
