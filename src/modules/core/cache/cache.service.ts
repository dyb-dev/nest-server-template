/*
 * @FileDesc: 缓存服务
 */

import { CACHE_MANAGER } from "@nestjs/cache-manager"
import { Inject, Injectable } from "@nestjs/common"
import { InjectPinoLogger } from "nestjs-pino"

import type { Cache } from "@nestjs/cache-manager"
import type { OnModuleDestroy, OnModuleInit } from "@nestjs/common"
import type { PinoLogger } from "nestjs-pino"

/** 缓存服务 */
@Injectable()
export class CacheService implements OnModuleInit, OnModuleDestroy {

    /** 日志记录器 */
    @InjectPinoLogger(CacheService.name)
    private readonly logger: PinoLogger

    /** 缓存管理器 */
    @Inject(CACHE_MANAGER)
    private readonly cacheManager: Cache

    private get redisClient () {

        return this.cacheManager.stores[0].store.client

    }

    /** HOOKS: 模块初始化 */
    public async onModuleInit (): Promise<void> {

        await this.redisClient.connect()
        this.registerEventListeners()

    }

    /** HOOKS: 模块销毁 */
    public async onModuleDestroy (): Promise<void> {

        try {

            await this.cacheManager.disconnect()

        }
        catch (error) {

            this.logger.error(error, "Cache disconnection failed")

        }

    }

    /** 是否已记录断连日志 */
    private isDisconnectLogged: boolean = false

    /** 注册事件监听器 */
    private registerEventListeners (): void {

        // 就绪事件
        this.redisClient.on("ready", () => {

            this.isDisconnectLogged = false
            this.logger.info("Cache reconnected")

        })
        // 错误事件
        this.redisClient.on("error", (error: Error) => {

            if (this.redisClient.isReady || !this.isDisconnectLogged) {

                this.isDisconnectLogged = !this.redisClient.isReady
                this.logger.error(error, "Cache error")

            }

        })

    }

}
