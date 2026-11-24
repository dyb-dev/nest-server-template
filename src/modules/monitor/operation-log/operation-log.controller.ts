/*
 * @FileDesc: 操作日志控制器
 */

import { Body, Query, Inject } from "@nestjs/common"

import { Controller, Get, Post, Permission } from "@/decorators"
import { PaginationResponseDto } from "@/dtos"

import { BatchDeleteRequestDto, GetListRequestDto, GetPageListRequestDto } from "./operation-log.dto"
import { OperationLogService } from "./operation-log.service"

import type { SysOperationLog } from "@/prisma/client"

/** 操作日志控制器 */
@Controller()
export class OperationLogController {

    /** 操作日志服务 */
    @Inject(OperationLogService)
    private readonly operationLogService: OperationLogService

    /**
     * 获取操作日志列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<SysOperationLog[]>} 日志列表
     */
    @Permission("system:operationLog:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<SysOperationLog[]> {

        const data = await this.operationLogService.getList(query)

        return data

    }

    /**
     * 获取分页操作日志列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<SysOperationLog>>} 日志列表和总数
     */
    @Permission("system:operationLog:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<SysOperationLog>> {

        const data = await this.operationLogService.getPageList(query)

        return data

    }

    /**
     * 批量删除操作日志
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:operationLog:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto): Promise<void> {

        await this.operationLogService.batchDelete(body)

    }

    /**
     * 删除所有操作日志
     *
     * @returns {Promise<void>}
     */
    @Permission("system:operationLog:delete")
    @Post()
    public async deleteAll (): Promise<void> {

        await this.operationLogService.deleteAll()

    }

}
