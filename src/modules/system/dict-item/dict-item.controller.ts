/*
 * @FileDesc: 字典项控制器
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
    DeleteRequestDto,
    BatchDeleteRequestDto
} from "./dict-item.dto"
import { DictItemService } from "./dict-item.service"

import type { SysDictItem } from "@/prisma/client"
import type { Request } from "express"

/** 字典项控制器 */
@Controller()
export class DictItemController {

    /** 字典项服务 */
    @Inject(DictItemService)
    private readonly dictItemService: DictItemService

    /**
     * 获取字典项列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<SysDictItem[]>} 字典项列表
     */
    @Permission("system:dict:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<SysDictItem[]> {

        const data = await this.dictItemService.getList(query)

        return data

    }

    /**
     * 获取分页字典项列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<SysDictItem>>} 字典项列表和总数
     */
    @Permission("system:dict:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<SysDictItem>> {

        const data = await this.dictItemService.getPageList(query)

        return data

    }

    /**
     * 获取字典项详情
     *
     * @param {GetDetailRequestDto} query 查询参数
     * @returns {Promise<SysDictItem>} 字典项详情
     */
    @Permission("system:dict:read")
    @Get()
    public async getDetail (@Query() query: GetDetailRequestDto): Promise<SysDictItem> {

        const data = await this.dictItemService.getDetail(query)

        return data

    }

    /**
     * 创建字典项
     *
     * @param {CreateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:dict:create")
    @Post()
    public async create (@Body() body: CreateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.dictItemService.create(body, user)

    }

    /**
     * 更新字典项
     *
     * @param {UpdateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:dict:update")
    @Post()
    public async update (@Body() body: UpdateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.dictItemService.update(body, user)

    }

    /**
     * 删除字典项
     *
     * @param {DeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:dict:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto): Promise<void> {

        await this.dictItemService.delete(body)

    }

    /**
     * 批量删除字典项
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:dict:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto): Promise<void> {

        await this.dictItemService.batchDelete(body)

    }

}
