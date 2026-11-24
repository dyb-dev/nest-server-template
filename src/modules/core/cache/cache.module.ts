/*
 * @FileDesc: 缓存模块
 */

import { createKeyv } from "@keyv/redis"
import { CacheModule as NestCacheModule } from "@nestjs/cache-manager"

import pkg from "@/../package.json"

import { CacheService } from "./cache.service"

import type { DynamicModule } from "@nestjs/common"

/** 缓存模块 */
export class CacheModule {

    static forRoot (): DynamicModule {

        return {
            module: CacheModule,
            global: true,
            imports: [
                NestCacheModule.register({
                    stores: [
                        createKeyv(
                            {
                                // 连接 URL
                                url: import.meta.env.VITE_CACHE_URL,
                                // 禁用离线队列
                                disableOfflineQueue: true,
                                // 命令选项
                                commandOptions: {
                                    // 执行超时时间
                                    timeout: 5000
                                }
                            },
                            {
                                // key 前缀分隔符
                                keyPrefixSeparator: ":",
                                // 使用异步删除键，避免阻塞主线程
                                useUnlink: true,
                                // 连接失败时抛出异常
                                throwOnConnectError: true,
                                // 操作失败时抛出异常
                                throwOnErrors: true,
                                // 连接超时时间 (毫秒)
                                connectionTimeout: 10000
                            }
                        )
                    ],
                    // key 前缀
                    namespace: `${pkg.name}:cache`,
                    // 缓存过期时间 (毫秒)
                    ttl: 60000,
                    // 刷新缓存阈值 (毫秒)
                    refreshThreshold: 10000
                })
            ],
            providers: [CacheService],
            exports: [NestCacheModule, CacheService]
        }

    }

}
