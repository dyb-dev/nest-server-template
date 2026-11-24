/*
 * @FileDesc: 排除敏感字段拦截器
 */

import { Injectable, StreamableFile } from "@nestjs/common"
import { isPlainObject, omit, mapValues } from "es-toolkit"
import { map } from "rxjs"

import type { NestInterceptor, ExecutionContext, CallHandler } from "@nestjs/common"
import type { Observable } from "rxjs"

/** 排除敏感字段拦截器 */
@Injectable()
export class OmitSensitiveFieldsInterceptor implements NestInterceptor {

    public intercept (_context: ExecutionContext, next: CallHandler): Observable<StreamableFile | unknown> {

        return next.handle().pipe(
            map((data: StreamableFile | unknown) => {

                return data instanceof StreamableFile ? data : this.omitSensitiveFields(data)

            })
        )

    }

    /**
     * 递归排除敏感字段
     *
     * @param {unknown} data 原始数据
     * @param {Set<string>} sensitiveFields 敏感字段集合
     * @returns {unknown} 排除敏感字段后的新数据
     */
    private omitSensitiveFields (data: unknown, sensitiveFields: Set<string> = new Set(["password"])): unknown {

        if (Array.isArray(data)) {

            return data.map(item => this.omitSensitiveFields(item, sensitiveFields))

        }

        if (isPlainObject(data)) {

            return mapValues(omit(data, [...sensitiveFields]), value => this.omitSensitiveFields(value, sensitiveFields))

        }

        return data

    }

}
