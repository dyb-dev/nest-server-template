/*
 * @FileDesc: 部门控制器
 */

import { Body, Query, Inject } from "@nestjs/common"

import { Controller, Get, Post, Permission, User } from "@/decorators"

import {
    GetListRequestDto,
    GetTreeRequestDto,
    GetDetailRequestDto,
    CreateRequestDto,
    UpdateRequestDto,
    DeleteRequestDto
} from "./dept.dto"
import { DeptService } from "./dept.service"

import type { SysDept } from "@/prisma/client"
import type { Request } from "express"

/** 部门控制器 */
@Controller()
export class DeptController {

    /** 部门服务 */
    @Inject(DeptService)
    private readonly deptService: DeptService

    /**
     * 获取部门列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<Omit<SysDept, "deletedAt">[]>} 部门列表
     */
    @Permission("system:dept:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<Omit<SysDept, "deletedAt">[]> {

        const data = await this.deptService.getList(query)

        return data

    }

    /**
     * 获取部门树
     *
     * @param {GetTreeRequestDto} query 查询参数
     * @returns {Promise<(Omit<SysDept, "deletedAt"> & { children: Omit<SysDept, "deletedAt">[] })[]>} 部门树
     */
    @Permission("system:dept:read")
    @Get()
    public async getTree (
        @Query() query: GetTreeRequestDto
    ): Promise<(Omit<SysDept, "deletedAt"> & { children: Omit<SysDept, "deletedAt">[] })[]> {

        const data = await this.deptService.getTree(query)

        return data

    }

    /**
     * 获取部门详情
     *
     * @param {GetDetailRequestDto} query 查询参数
     * @returns {Promise<Omit<SysDept, "deletedAt">>} 部门详情
     */
    @Permission("system:dept:read")
    @Get()
    public async getDetail (@Query() query: GetDetailRequestDto): Promise<Omit<SysDept, "deletedAt">> {

        const data = await this.deptService.getDetail(query)

        return data

    }

    /**
     * 创建部门
     *
     * @param {CreateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:dept:create")
    @Post()
    public async create (@Body() body: CreateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.deptService.create(body, user)

    }

    /**
     * 更新部门
     *
     * @param {UpdateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:dept:update")
    @Post()
    public async update (@Body() body: UpdateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.deptService.update(body, user)

    }

    /**
     * 删除部门
     *
     * @param {DeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:dept:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto): Promise<void> {

        await this.deptService.delete(body)

    }

}
