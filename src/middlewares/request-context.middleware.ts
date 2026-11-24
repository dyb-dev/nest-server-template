/*
 * @FileDesc: 请求上下文中间件
 */

import { randomUUID } from "node:crypto"

import { Inject, Injectable } from "@nestjs/common"
import { isPlainObject, mapValues } from "es-toolkit"

import { LocationService, UserAgentService } from "@/modules"

import type { NestMiddleware } from "@nestjs/common"
import type { Request, Response, NextFunction } from "express"

/** 请求上下文中间件 */
@Injectable()
export class RequestContextMiddleware implements NestMiddleware {

    /** 位置服务 */
    @Inject(LocationService)
    private readonly locationService: LocationService

    /** UserAgent 服务 */
    @Inject(UserAgentService)
    private readonly userAgentService: UserAgentService

    public async use (request: Request, _response: Response, next: NextFunction): Promise<void> {

        request.startTime = Date.now()
        const requestId = request.headers["x-request-id"]
        request.id = (Array.isArray(requestId) ? requestId[0] : requestId) || randomUUID()
        const params = (request.method === "POST" ? request.body : request.query) ?? {}
        request.maskedParams = this.maskSensitiveFields(params)
        request.location = request.ip && await this.locationService.getLocationByIp(request.ip)
        const userAgent = request.headers["user-agent"]
        request.browser = userAgent && this.userAgentService.getBrowser(userAgent)
        request.os = userAgent && this.userAgentService.getOS(userAgent)

        next()

    }

    /**
     * 递归覆盖敏感字段对应的值
     *
     * @param {Record<string, any>} data 原始数据
     * @param {Set<string>} sensitiveFields 敏感字段集合
     * @returns {Record<string, any>} 覆盖敏感字段的值后的新数据
     */
    private maskSensitiveFields (
        data: Record<string, any>,
        sensitiveFields: Set<string> = new Set(["password", "oldPassword", "newPassword"])
    ): Record<string, any> {

        if (Array.isArray(data)) {

            return data.map(item => this.maskSensitiveFields(item, sensitiveFields))

        }

        if (isPlainObject(data)) {

            return mapValues(data, (value, key) =>
                sensitiveFields.has(key) ? "******" : this.maskSensitiveFields(value, sensitiveFields)
            )

        }

        return data

    }

}
