/*
 * @FileDesc: 定时任务日志控制器
 */

import { Body, Query, Inject } from "@nestjs/common"

import { Controller, Get, Post, Permission } from "@/decorators"
import { PaginationResponseDto } from "@/dtos"

import { BatchDeleteRequestDto, GetListRequestDto, GetPageListRequestDto } from "./job-log.dto"
import { JobLogService } from "./job-log.service"

import type { SysJobLog } from "@/prisma/client"

/** 定时任务日志控制器 */
@Controller()
export class JobLogController {

    /** 定时任务日志服务 */
    @Inject(JobLogService)
    private readonly jobLogService: JobLogService

    /**
     * 获取定时任务日志列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<SysJobLog[]>} 日志列表
     */
    @Permission("system:job:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<SysJobLog[]> {

        const data = await this.jobLogService.getList(query)

        return data

    }

    /**
     * 获取分页定时任务日志列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<SysJobLog>>} 日志列表和总数
     */
    @Permission("system:job:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<SysJobLog>> {

        const data = await this.jobLogService.getPageList(query)

        return data

    }

    /**
     * 批量删除定时任务日志
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:job:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto): Promise<void> {

        await this.jobLogService.batchDelete(body)

    }

    /**
     * 删除所有定时任务日志
     *
     * @returns {Promise<void>}
     */
    @Permission("system:job:delete")
    @Post()
    public async deleteAll (): Promise<void> {

        await this.jobLogService.deleteAll()

    }

}
