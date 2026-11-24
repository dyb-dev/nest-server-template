/*
 * @FileDesc: App 模块
 */

import { Module } from "@nestjs/common"
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from "@nestjs/core"
import { ThrottlerGuard } from "@nestjs/throttler"
import cookieParser from "cookie-parser"
import helmet from "helmet"

import { GlobalExceptionFilter } from "@/exception-filters"
import { CsrfGuard, AuthGuard, ReplayGuard, PermissionGuard } from "@/guards"
import { CryptoInterceptor, RequestLogInterceptor, WrapResponseInterceptor, OmitSensitiveFieldsInterceptor } from "@/interceptors"
import { RequestContextMiddleware } from "@/middlewares"
import { CoreModule, MessageQueueModule, SharedModule, SchedulerModule, MonitorModule, SystemModule, AuthModule } from "@/modules"
import { ValidationPipe } from "@/pipes"

import type { MiddlewareConsumer, NestModule } from "@nestjs/common"

/** App 模块 */
@Module({
    imports: [CoreModule.forRoot(), MessageQueueModule, SharedModule, SchedulerModule, MonitorModule, SystemModule, AuthModule],
    providers: [
        {
            provide: APP_GUARD,
            useClass: ThrottlerGuard
        },
        {
            provide: APP_GUARD,
            useClass: CsrfGuard
        },
        {
            provide: APP_GUARD,
            useClass: AuthGuard
        },
        {
            provide: APP_GUARD,
            useClass: ReplayGuard
        },
        {
            provide: APP_GUARD,
            useClass: PermissionGuard
        },
        {
            provide: APP_INTERCEPTOR,
            useClass: RequestLogInterceptor
        },
        {
            provide: APP_INTERCEPTOR,
            useClass: WrapResponseInterceptor
        },
        {
            provide: APP_INTERCEPTOR,
            useClass: CryptoInterceptor
        },
        {
            provide: APP_INTERCEPTOR,
            useClass: OmitSensitiveFieldsInterceptor
        },
        {
            provide: APP_PIPE,
            useClass: ValidationPipe
        },
        {
            provide: APP_FILTER,
            useClass: GlobalExceptionFilter
        }
    ]
})
export class AppModule implements NestModule {

    public configure (consumer: MiddlewareConsumer) {

        consumer.apply(helmet(), cookieParser(), RequestContextMiddleware).forRoutes("*path")

    }

}
