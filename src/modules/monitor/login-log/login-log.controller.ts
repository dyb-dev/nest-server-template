/*
 * @FileDesc: 登录日志控制器
 */

import { Body, Query, Inject } from "@nestjs/common"

import { Controller, Get, Post, Permission } from "@/decorators"
import { PaginationResponseDto } from "@/dtos"

import { BatchDeleteRequestDto, GetListRequestDto, GetPageListRequestDto } from "./login-log.dto"
import { LoginLogService } from "./login-log.service"

import type { SysLoginLog } from "@/prisma/client"

/** 登录日志控制器 */
@Controller()
export class LoginLogController {

    /** 登录日志服务 */
    @Inject(LoginLogService)
    private readonly loginLogService: LoginLogService

    /**
     * 获取登录日志列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<SysLoginLog[]>} 日志列表
     */
    @Permission("system:loginLog:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<SysLoginLog[]> {

        const data = await this.loginLogService.getList(query)

        return data

    }

    /**
     * 获取分页登录日志列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<SysLoginLog>>} 日志列表和总数
     */
    @Permission("system:loginLog:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<SysLoginLog>> {

        const data = await this.loginLogService.getPageList(query)

        return data

    }

    /**
     * 批量删除登录日志
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:loginLog:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto): Promise<void> {

        await this.loginLogService.batchDelete(body)

    }

    /**
     * 删除所有登录日志
     *
     * @returns {Promise<void>}
     */
    @Permission("system:loginLog:delete")
    @Post()
    public async deleteAll (): Promise<void> {

        await this.loginLogService.deleteAll()

    }

}
