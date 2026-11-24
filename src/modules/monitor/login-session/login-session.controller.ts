/*
 * @FileDesc: 登录会话控制器
 */

import { Body, Query, Inject } from "@nestjs/common"

import { Controller, Get, Post, Permission } from "@/decorators"
import { PaginationResponseDto } from "@/dtos"

import { DeleteRequestDto, GetListRequestDto, GetPageListRequestDto } from "./login-session.dto"
import { LoginSessionService } from "./login-session.service"

import type { SysLoginSession } from "@/prisma/client"

/** 登录会话控制器 */
@Controller()
export class LoginSessionController {

    /** 登录会话服务 */
    @Inject(LoginSessionService)
    private readonly loginSessionService: LoginSessionService

    /**
     * 获取登录会话列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<SysLoginSession[]>} 会话列表
     */
    @Permission("system:loginSession:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<SysLoginSession[]> {

        const data = await this.loginSessionService.getList(query)

        return data

    }

    /**
     * 获取分页登录会话列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<SysLoginSession>>} 会话列表和总数
     */
    @Permission("system:loginSession:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<SysLoginSession>> {

        const data = await this.loginSessionService.getPageList(query)

        return data

    }

    /**
     * 删除登录会话
     *
     * @param {DeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:loginSession:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto): Promise<void> {

        await this.loginSessionService.delete(body)

    }

}
