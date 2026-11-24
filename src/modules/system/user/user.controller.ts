/*
 * @FileDesc: 用户控制器
 */

import { Body, Query, Inject } from "@nestjs/common"

import { Controller, Post, Get, Permission, User } from "@/decorators"
import { PaginationResponseDto } from "@/dtos"

import {
    CreateRequestDto,
    UpdateRequestDto,
    GetListRequestDto,
    GetPageListRequestDto,
    GetDetailRequestDto,
    ResetPasswordRequestDto,
    UpdateStatusRequestDto,
    DeleteRequestDto,
    BatchDeleteRequestDto
} from "./user.dto"
import { UserService } from "./user.service"

import type { SysUser } from "@/prisma/client"
import type { Request } from "express"

/** 用户控制器 */
@Controller()
export class UserController {

    /** 用户服务 */
    @Inject(UserService)
    private readonly userService: UserService

    /**
     * 获取用户列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<Omit<SysUser, "password" | "deletedAt">[]>} 用户列表
     */
    @Permission("system:user:read")
    @Get()
    public async getList (
        @Query() query: GetListRequestDto,
        @User() user: Request["user"]
    ): Promise<Omit<SysUser, "password" | "deletedAt">[]> {

        const data = await this.userService.getList(query, user)

        return data

    }

    /**
     * 获取分页用户列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<PaginationResponseDto<Omit<SysUser, "password" | "deletedAt">>>} 用户列表和总数
     */
    @Permission("system:user:read")
    @Get()
    public async getPageList (
        @Query() query: GetPageListRequestDto,
        @User() user: Request["user"]
    ): Promise<PaginationResponseDto<Omit<SysUser, "password" | "deletedAt">>> {

        const data = await this.userService.getPageList(query, user)

        return data

    }

    /**
     * 获取用户详情
     *
     * @param {GetDetailRequestDto} query 查询参数
     * @returns {Promise<Omit<SysUser, "password" | "deletedAt">>} 用户详情
     */
    @Permission("system:user:read")
    @Get()
    public async getDetail (@Query() query: GetDetailRequestDto): Promise<Omit<SysUser, "password" | "deletedAt">> {

        const data = await this.userService.getDetail(query)

        return data

    }

    /**
     * 创建用户
     *
     * @param {CreateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:user:create")
    @Post()
    public async create (@Body() body: CreateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.userService.create(body, user)

    }

    /**
     * 更新用户
     *
     * @param {UpdateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:user:update")
    @Post()
    public async update (@Body() body: UpdateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.userService.update(body, user)

    }

    /**
     * 更新用户状态
     *
     * @param {UpdateStatusRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:user:update")
    @Post()
    public async updateStatus (@Body() body: UpdateStatusRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.userService.updateStatus(body, user)

    }

    /**
     * 重置用户密码
     *
     * @param {ResetPasswordRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:user:resetPassword")
    @Post()
    public async resetPassword (@Body() body: ResetPasswordRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.userService.resetPassword(body, user)

    }

    /**
     * 删除用户
     *
     * @param {DeleteRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:user:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.userService.delete(body, user)

    }

    /**
     * 批量删除用户
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:user:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.userService.batchDelete(body, user)

    }

    /**
     * 获取激活用户列表
     *
     * @returns {Promise<Omit<SysUser, "password" | "deletedAt">[]>} 激活用户列表
     */
    @Permission("system:user:read")
    @Get()
    public async getActiveList (): Promise<Omit<SysUser, "password" | "deletedAt">[]> {

        const data = await this.userService.getActiveList()

        return data

    }

}
