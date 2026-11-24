/*
 * @FileDesc: 请求日志拦截器
 */

import { Inject, Injectable, StreamableFile } from "@nestjs/common"
import { omit } from "es-toolkit"
import { InjectPinoLogger } from "nestjs-pino"
import { tap } from "rxjs"

import { ResponseDto } from "@/dtos"
import { OperationLogService } from "@/modules"
import { getBaseUrl } from "@/utils"

import type { NestInterceptor, ExecutionContext, CallHandler } from "@nestjs/common"
import type { Request } from "express"
import type { PinoLogger } from "nestjs-pino"
import type { Observable } from "rxjs"

/** 请求日志拦截器 */
@Injectable()
export class RequestLogInterceptor implements NestInterceptor {

    /** 日志记录器 */
    @InjectPinoLogger(RequestLogInterceptor.name)
    private readonly logger: PinoLogger

    /** 操作日志服务 */
    @Inject(OperationLogService)
    private readonly operationLogService: OperationLogService

    public intercept (context: ExecutionContext, next: CallHandler): Observable<StreamableFile | ResponseDto> {

        const httpContext = context.switchToHttp()
        const request = httpContext.getRequest<Request>()

        return next.handle().pipe(
            tap((data: StreamableFile | ResponseDto) => {

                const {
                    id,
                    startTime,
                    user,
                    method,
                    path,
                    ip,
                    location,
                    browser,
                    os,
                    headers: { referer },
                    maskedParams: params
                } = request

                const result = data instanceof StreamableFile ? {} : data

                const duration = Date.now() - startTime

                this.operationLogService.create({
                    requestId: id as string,
                    userId: user?.id,
                    username: user?.username,
                    method,
                    path,
                    params,
                    result,
                    ip,
                    location,
                    browser,
                    os,
                    isSuccess: true,
                    message: "操作成功",
                    duration
                })

                this.logger.info(
                    {
                        request: {
                            id,
                            userId: user?.id ?? null,
                            method,
                            path,
                            params,
                            ip,
                            location,
                            browser,
                            os,
                            referer: referer ? getBaseUrl(referer) : null
                        },
                        response: {
                            ...omit(result, ["data", "requestId"])
                        },
                        duration
                    },
                    "Request completed"
                )

            })
        )

    }

}
