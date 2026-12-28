/*
 * @FileDesc: 日志模块
 */

import { LoggerModule as PinoLoggerModule } from "nestjs-pino"
import { stdSerializers } from "pino"

import pkg from "@/../package.json"
import { isDevEnv } from "@/utils"

import type { DynamicModule } from "@nestjs/common"
import type { PrettyOptions } from "pino-pretty"

/** 日志模块 */
export class LoggerModule {

    static forRoot (): DynamicModule {

        return {
            module: LoggerModule,
            global: true,
            imports: [
                PinoLoggerModule.forRoot({
                    pinoHttp: {
                        // 应用名称
                        name: pkg.name,
                        // 日志级别
                        level: isDevEnv() ? "debug" : "info",
                        // 是否启用自动日志
                        autoLogging: false,
                        // 序列化
                        serializers: {
                            req: () => void 0,
                            res: () => void 0,
                            error: stdSerializers.err
                        },
                        // 自定义属性键
                        customAttributeKeys: {
                            err: "error"
                        },
                        // 传输配置
                        transport: isDevEnv()
                            ? {
                                target: "pino-pretty",
                                options: {
                                    // 忽略字段
                                    ignore: "name,pid,hostname,context",
                                    // 时间格式
                                    translateTime: "SYS:yyyy-mm-dd HH:MM:ss.l",
                                    // 消息格式
                                    messageFormat: "{if context}[{context}] {end}{msg}"
                                } satisfies PrettyOptions
                            }
                            : void 0
                    }
                })
            ],
            exports: [PinoLoggerModule]
        }

    }

}
