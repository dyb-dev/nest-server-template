/*
 * @FileDesc: 应用入口文件
 */

import { NestApplication, NestFactory } from "@nestjs/core"
import { Logger } from "nestjs-pino"

import { AppModule } from "@/app.module"
import { ProcessErrorService } from "@/modules"

import type { NestExpressApplication } from "@nestjs/platform-express"

const { DEV, PROD, VITE_GLOBAL_PREFIX, VITE_STORAGE_ROOT, VITE_PORT } = import.meta.env

// 创建应用
export const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    // 指定 Nest 内部日志中保留的级别
    logger: ["error", "fatal"]
})

/** 进程错误服务 */
const processErrorService = app.get(ProcessErrorService)
// 设置 Nest 应用实例
processErrorService.setApp(app)

// 兼容反向代理 (Nginx) 场景以获取客户端真实 IP
app.set("trust proxy", 1)

// 设置全局前缀
app.setGlobalPrefix(VITE_GLOBAL_PREFIX)

// 使用静态资源
DEV && app.useStaticAssets(VITE_STORAGE_ROOT)

// 启用关闭钩子
app.enableShutdownHooks()

// 生产环境
if (PROD) {

    try {

        // 监听端口
        await app.listen(VITE_PORT)
        // 记录启动成功
        app.get(Logger).log("Nest application successfully started", NestApplication.name)

    }
    catch (error) {

        // 记录错误退出进程
        processErrorService.exitWithError(error, "Nest application startup failed")

    }

}
