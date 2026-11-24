/*
 * @FileDesc: 核心模块
 */

import { HttpModule } from "@nestjs/axios"
import { seconds, ThrottlerModule } from "@nestjs/throttler"
import { ClsPluginTransactional } from "@nestjs-cls/transactional"
import { TransactionalAdapterPrisma } from "@nestjs-cls/transactional-adapter-prisma"
import { ClsModule } from "nestjs-cls"

import { CacheModule } from "./cache"
import { DatabaseModule, DatabaseService } from "./database"
import { LoggerModule } from "./logger"
import { MessageQueueModule } from "./message-queue"
import { ProcessErrorModule } from "./process-error"
import { StorageModule } from "./storage"

import type { DynamicModule } from "@nestjs/common"
import type { SQLFlavor } from "node_modules/@nestjs-cls/transactional-adapter-prisma/dist/cjs/lib/savepoint-syntax"

/**
 * 核心模块
 * - 其子模块均为全局模块
 */
export class CoreModule {

    static forRoot (): DynamicModule {

        return {
            module: CoreModule,
            imports: [
                LoggerModule.forRoot(),
                ProcessErrorModule.forRoot(),

                HttpModule.register({
                    // 全局模块
                    global: true,
                    // 请求超时时间 (毫秒)
                    timeout: 10000
                }),
                ThrottlerModule.forRoot({
                    // 限流选项
                    throttlers: [
                        // 每秒 20 次请求
                        { name: "short", ttl: seconds(1), limit: 20 },
                        // 每分钟 600 次请求
                        { name: "long", ttl: seconds(60), limit: 600 }
                    ]
                }),

                DatabaseModule.forRoot(),
                ClsModule.forRoot({
                    // 全局模块
                    global: true,
                    // 事务插件
                    plugins: [
                        new ClsPluginTransactional({
                            // ORM 适配器
                            adapter: new TransactionalAdapterPrisma({
                                // 自定义 PrismaClient 注入令牌
                                prismaInjectionToken: DatabaseService,
                                // 数据库
                                sqlFlavor: import.meta.env.VITE_DATABASE_URL.split("://")[0] as SQLFlavor
                            })
                        })
                    ]
                }),

                CacheModule.forRoot(),
                MessageQueueModule.forRoot(),

                StorageModule.forRoot()
            ]
        }

    }

}
