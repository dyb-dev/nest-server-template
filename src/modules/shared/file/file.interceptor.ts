/*
 * @FileDesc: 文件拦截器
 */

import { Injectable, BadRequestException, PayloadTooLargeException, UnsupportedMediaTypeException } from "@nestjs/common"
import { catchError } from "rxjs"

import { ParameterValidationException } from "@/exceptions"

import type { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common"
import type { Observable } from "rxjs"

/** 映射上传异常拦截器 */
@Injectable()
export class MapUploadExceptionInterceptor implements NestInterceptor {

    public intercept (_context: ExecutionContext, next: CallHandler): Observable<unknown> {

        return next.handle().pipe(
            catchError((error: unknown) => {

                if (
                    error instanceof BadRequestException ||
                    error instanceof PayloadTooLargeException ||
                    error instanceof UnsupportedMediaTypeException
                ) {

                    throw new ParameterValidationException(error.message)

                }

                throw error

            })
        )

    }

}
