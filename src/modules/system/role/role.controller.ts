/*
 * @FileDesc: 角色控制器
 */

import { Body, Query, Inject } from "@nestjs/common"

import { Controller, Get, Post, Permission, User } from "@/decorators"
import { PaginationResponseDto } from "@/dtos"

import {
    GetListRequestDto,
    GetPageListRequestDto,
    GetDetailRequestDto,
    CreateRequestDto,
    UpdateRequestDto,
    UpdateStatusRequestDto,
    UpdateDataScopeRequestDto,
    DeleteRequestDto,
    BatchDeleteRequestDto,
    GetBoundUserPageListRequestDto,
    GetUnboundUserPageListRequestDto,
    BatchBindUserRequestDto,
    UnbindUserRequestDto,
    BatchUnbindUserRequestDto
} from "./role.dto"
import { RoleService } from "./role.service"

import type { SysRole, SysUser } from "@/prisma/client"
import type { Request } from "express"

/** 角色控制器 */
@Controller()
export class RoleController {

    /** 角色服务 */
    @Inject(RoleService)
    private readonly roleService: RoleService

    /**
     * 获取角色列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<Omit<SysRole, "deletedAt">[]>} 角色列表
     */
    @Permission("system:role:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<Omit<SysRole, "deletedAt">[]> {

        const data = await this.roleService.getList(query)

        return data

    }

    /**
     * 获取分页角色列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<Omit<SysRole, "deletedAt">>>} 角色列表和总数
     */
    @Permission("system:role:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<Omit<SysRole, "deletedAt">>> {

        const data = await this.roleService.getPageList(query)

        return data

    }

    /**
     * 获取角色详情
     *
     * @param {GetDetailRequestDto} query 查询参数
     * @returns {Promise<Omit<SysRole, "deletedAt">>} 角色详情
     */
    @Permission("system:role:read")
    @Get()
    public async getDetail (@Query() query: GetDetailRequestDto): Promise<Omit<SysRole, "deletedAt">> {

        const data = await this.roleService.getDetail(query)

        return data

    }

    /**
     * 创建角色
     *
     * @param {CreateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:role:create")
    @Post()
    public async create (@Body() body: CreateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.roleService.create(body, user)

    }

    /**
     * 更新角色
     *
     * @param {UpdateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:role:update")
    @Post()
    public async update (@Body() body: UpdateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.roleService.update(body, user)

    }

    /**
     * 更新角色状态
     *
     * @param {UpdateStatusRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:role:update")
    @Post()
    public async updateStatus (@Body() body: UpdateStatusRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.roleService.updateStatus(body, user)

    }

    /**
     * 更新角色数据权限
     *
     * @param {UpdateDataScopeRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:role:update")
    @Post()
    public async updateDataScope (@Body() body: UpdateDataScopeRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.roleService.updateDataScope(body, user)

    }

    /**
     * 删除角色
     *
     * @param {DeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:role:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto): Promise<void> {

        await this.roleService.delete(body)

    }

    /**
     * 批量删除角色
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:role:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto): Promise<void> {

        await this.roleService.batchDelete(body)

    }

    /**
     * 获取角色已绑定用户分页列表
     *
     * @param {GetBoundUserPageListRequestDto} query 查询参数
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<PaginationResponseDto<Omit<SysUser, "password" | "deletedAt">>>} 用户列表和总数
     */
    @Permission("system:role:read")
    @Get()
    public async getBoundUserPageList (
        @Query() query: GetBoundUserPageListRequestDto,
        @User() user: Request["user"]
    ): Promise<PaginationResponseDto<Omit<SysUser, "password" | "deletedAt">>> {

        const data = await this.roleService.getBoundUserPageList(query, user)

        return data

    }

    /**
     * 获取角色未绑定用户分页列表
     *
     * @param {GetUnboundUserPageListRequestDto} query 查询参数
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<PaginationResponseDto<Omit<SysUser, "password" | "deletedAt">>>} 用户列表和总数
     */
    @Permission("system:role:read")
    @Get()
    public async getUnboundUserPageList (
        @Query() query: GetUnboundUserPageListRequestDto,
        @User() user: Request["user"]
    ): Promise<PaginationResponseDto<Omit<SysUser, "password" | "deletedAt">>> {

        const data = await this.roleService.getUnboundUserPageList(query, user)

        return data

    }

    /**
     * 批量绑定用户
     *
     * @param {BatchBindUserRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:role:update")
    @Post()
    public async batchBindUser (@Body() body: BatchBindUserRequestDto): Promise<void> {

        await this.roleService.batchBindUser(body)

    }

    /**
     * 解绑用户
     *
     * @param {UnbindUserRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:role:update")
    @Post()
    public async unbindUser (@Body() body: UnbindUserRequestDto): Promise<void> {

        await this.roleService.unbindUser(body)

    }

    /**
     * 批量解绑用户
     *
     * @param {BatchUnbindUserRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:role:update")
    @Post()
    public async batchUnbindUser (@Body() body: BatchUnbindUserRequestDto): Promise<void> {

        await this.roleService.batchUnbindUser(body)

    }

}
