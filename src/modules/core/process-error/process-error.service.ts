/*
 * @FileDesc: 进程错误服务
 */

import { Injectable } from "@nestjs/common"
import { InjectPinoLogger } from "nestjs-pino"

import type { INestApplication, OnModuleDestroy, OnModuleInit } from "@nestjs/common"
import type { PinoLogger } from "nestjs-pino"

/** 进程错误服务 */
@Injectable()
export class ProcessErrorService implements OnModuleInit, OnModuleDestroy {

    /** 日志记录器 */
    @InjectPinoLogger(ProcessErrorService.name)
    private readonly logger: PinoLogger

    /** Nest 应用实例 */
    private app?: INestApplication

    /** 是否退出中 */
    private isExiting: boolean = false

    // 监听未捕获异常
    private readonly onUncaughtException = (error: unknown) => this.exitWithError(error, "Uncaught exception")
    // 监听未处理 Promise 拒绝
    private readonly onUnhandledRejection = (reason: unknown) => this.exitWithError(reason, "Unhandled rejection")

    /** HOOKS: 模块初始化 */
    public onModuleInit (): void {

        process.on("uncaughtException", this.onUncaughtException)
        process.on("unhandledRejection", this.onUnhandledRejection)

    }

    /** HOOKS: 模块销毁 */
    public onModuleDestroy (): void {

        // 在执行 exitWithError 期间之外取消监听
        // 原因: 在执行 exitWithError 期间取消监听，后续出现异常，会导致进程提前退出
        if (!this.isExiting) {

            process.off("uncaughtException", this.onUncaughtException)
            process.off("unhandledRejection", this.onUnhandledRejection)

        }

    }

    /**
     * 设置 Nest 应用实例
     *
     * @param {INestApplication} app Nest 应用实例
     */
    public setApp (app: INestApplication): void {

        this.app = app

    }

    /**
     * 记录错误退出进程
     *
     * @param {unknown} error 错误对象
     * @param {string} message 消息
     * @returns {*}  {Promise<void>}
     */
    public async exitWithError (error: unknown, message: string): Promise<void> {

        // 退出中时
        if (this.isExiting) {

            return

        }
        this.isExiting = true

        this.logger.fatal(error, message)

        // 超时强制退出进程
        setTimeout(() => process.exit(1), 10000)

        try {

            // 优雅关闭
            await this.app?.close()

        }
        catch (e) {

            this.logger.error(e, "Nest application shutdown failed")

        }

        // 日志输出为异步，延时退出进程
        setTimeout(() => process.exit(1), 100)

    }

}
