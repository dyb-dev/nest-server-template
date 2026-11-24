/*
 * @FileDesc: 岗位控制器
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
    DeleteRequestDto,
    BatchDeleteRequestDto
} from "./post.dto"
import { PostService } from "./post.service"

import type { SysPost } from "@/prisma/client"
import type { Request } from "express"

/** 岗位控制器 */
@Controller()
export class PostController {

    /** 岗位服务 */
    @Inject(PostService)
    private readonly postService: PostService

    /**
     * 获取岗位列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<SysPost[]>} 岗位列表
     */
    @Permission("system:post:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<SysPost[]> {

        const data = await this.postService.getList(query)

        return data

    }

    /**
     * 获取分页岗位列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<SysPost>>} 岗位列表和总数
     */
    @Permission("system:post:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<SysPost>> {

        const data = await this.postService.getPageList(query)

        return data

    }

    /**
     * 获取岗位详情
     *
     * @param {GetDetailRequestDto} query 查询参数
     * @returns {Promise<SysPost>} 岗位详情
     */
    @Permission("system:post:read")
    @Get()
    public async getDetail (@Query() query: GetDetailRequestDto): Promise<SysPost> {

        const data = await this.postService.getDetail(query)

        return data

    }

    /**
     * 创建岗位
     *
     * @param {CreateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:post:create")
    @Post()
    public async create (@Body() body: CreateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.postService.create(body, user)

    }

    /**
     * 更新岗位
     *
     * @param {UpdateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:post:update")
    @Post()
    public async update (@Body() body: UpdateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.postService.update(body, user)

    }

    /**
     * 删除岗位
     *
     * @param {DeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:post:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto): Promise<void> {

        await this.postService.delete(body)

    }

    /**
     * 批量删除岗位
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:post:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto): Promise<void> {

        await this.postService.batchDelete(body)

    }

}
