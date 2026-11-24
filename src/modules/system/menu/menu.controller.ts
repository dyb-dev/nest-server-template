/*
 * @FileDesc: 菜单控制器
 */

import { Body, Query, Inject } from "@nestjs/common"

import { Controller, Get, Post, Permission, User } from "@/decorators"

import {
    GetListRequestDto,
    GetDetailRequestDto,
    CreateRequestDto,
    UpdateRequestDto,
    DeleteRequestDto,
    GetTreeRequestDto
} from "./menu.dto"
import { MenuService } from "./menu.service"

import type { SysMenu } from "@/prisma/client"
import type { Request } from "express"

/** 菜单控制器 */
@Controller()
export class MenuController {

    /** 菜单服务 */
    @Inject(MenuService)
    private readonly menuService: MenuService

    /**
     * 获取菜单列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<SysMenu[]>} 菜单列表
     */
    @Permission("system:menu:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto, @User() user: Request["user"]): Promise<SysMenu[]> {

        const data = await this.menuService.getList(query, user)

        return data

    }

    /**
     * 获取菜单树
     *
     * @param {GetTreeRequestDto} query 查询参数
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<(SysMenu & { children: SysMenu[] })[]>} 菜单树
     */
    @Permission("system:menu:read")
    @Get()
    public async getTree (
        @Query() query: GetTreeRequestDto,
        @User() user: Request["user"]
    ): Promise<(SysMenu & { children: SysMenu[] })[]> {

        const data = await this.menuService.getTree(query, user)

        return data

    }

    /**
     * 获取菜单详情
     *
     * @param {GetDetailRequestDto} query 查询参数
     * @returns {Promise<SysMenu>} 菜单详情
     */
    @Permission("system:menu:read")
    @Get()
    public async getDetail (@Query() query: GetDetailRequestDto): Promise<SysMenu> {

        const data = await this.menuService.getDetail(query)

        return data

    }

    /**
     * 创建菜单
     *
     * @param {CreateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:menu:create")
    @Post()
    public async create (@Body() body: CreateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.menuService.create(body, user)

    }

    /**
     * 更新菜单
     *
     * @param {UpdateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:menu:update")
    @Post()
    public async update (@Body() body: UpdateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.menuService.update(body, user)

    }

    /**
     * 删除菜单
     *
     * @param {DeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:menu:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto): Promise<void> {

        await this.menuService.delete(body)

    }

    /**
     * 获取激活菜单树
     *
     * @returns {Promise<(SysMenu & { children: SysMenu[] })[]>} 激活菜单树
     */
    @Permission("system:menu:read")
    @Get()
    public async getActiveTree (): Promise<(SysMenu & { children: SysMenu[] })[]> {

        const data = await this.menuService.getActiveTree()

        return data

    }

}
