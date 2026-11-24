/*
 * @FileDesc: 消息队列模块
 */

import { BullModule } from "@nestjs/bullmq"

import pkg from "@/../package.json"

import type { DynamicModule } from "@nestjs/common"
import type { ConnectionOptions, KeyPrefixOptions, QueueBaseOptions, QueueOptions, WorkerOptions } from "bullmq"

/** 基础选项 */
const BASE_OPTIONS: QueueBaseOptions & KeyPrefixOptions = {
    // 连接选项
    connection: {
        // 连接 redis 时，请确保 redis.conf 设置 (持久化: appendonly yes) 和 (最大内存策略: maxmemory-policy noeviction)
        url: import.meta.env.VITE_CACHE_URL,
        // 连接超时时间 (毫秒)
        connectTimeout: 10000
    },
    // key 前缀
    prefix: `${pkg.name}:message-queue`
}

/** 默认 Queue 选项 */
export const DEFAULT_QUEUE_OPTIONS: QueueOptions = {
    ...BASE_OPTIONS,
    connection: {
        ...BASE_OPTIONS.connection,
        // 是否启用离线队列
        enableOfflineQueue: false,
        // 命令执行超时时间
        commandTimeout: 5000
    } as ConnectionOptions,
    // 默认任务选项
    defaultJobOptions: {
        // 任务完成后处理规则
        removeOnComplete: true,
        // 任务失败后处理规则
        removeOnFail: { age: 7 * 24 * 3600, count: 500 }
    }
}

/** 默认 Worker 选项 */
export const DEFAULT_WORKER_OPTIONS: WorkerOptions = {
    ...BASE_OPTIONS,
    connection: {
        ...BASE_OPTIONS.connection,
        enableOfflineQueue: true,
        commandTimeout: void 0
    } as ConnectionOptions
}

/** 消息队列模块 */
export class MessageQueueModule {

    static forRoot (): DynamicModule {

        return {
            module: MessageQueueModule,
            global: true,
            imports: [BullModule.forRoot(DEFAULT_QUEUE_OPTIONS)],
            exports: [BullModule]
        }

    }

}
