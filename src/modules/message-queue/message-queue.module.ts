/*
 * @FileDesc: 消息队列模块
 */

import { Module } from "@nestjs/common"

import { JobQueueModule } from "./job-queue"

/** 消息队列模块 */
@Module({
    imports: [JobQueueModule],
    exports: [JobQueueModule]
})
export class MessageQueueModule {}
