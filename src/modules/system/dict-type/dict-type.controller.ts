/*
 * @FileDesc: 字典类型控制器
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
} from "./dict-type.dto"
import { DictTypeService } from "./dict-type.service"

import type { SysDictType } from "@/prisma/client"
import type { Request } from "express"

/** 字典类型控制器 */
@Controller()
export class DictTypeController {

    /** 字典类型服务 */
    @Inject(DictTypeService)
    private readonly dictTypeService: DictTypeService

    /**
     * 获取字典类型列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<SysDictType[]>} 字典类型列表
     */
    @Permission("system:dict:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<SysDictType[]> {

        const data = await this.dictTypeService.getList(query)

        return data

    }

    /**
     * 获取分页字典类型列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<SysDictType>>} 字典类型列表和总数
     */
    @Permission("system:dict:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<SysDictType>> {

        const data = await this.dictTypeService.getPageList(query)

        return data

    }

    /**
     * 获取字典类型详情
     *
     * @param {GetDetailRequestDto} query 查询参数
     * @returns {Promise<SysDictType>} 字典类型详情
     */
    @Permission("system:dict:read")
    @Get()
    public async getDetail (@Query() query: GetDetailRequestDto): Promise<SysDictType> {

        const data = await this.dictTypeService.getDetail(query)

        return data

    }

    /**
     * 创建字典类型
     *
     * @param {CreateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:dict:create")
    @Post()
    public async create (@Body() body: CreateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.dictTypeService.create(body, user)

    }

    /**
     * 更新字典类型
     *
     * @param {UpdateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:dict:update")
    @Post()
    public async update (@Body() body: UpdateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.dictTypeService.update(body, user)

    }

    /**
     * 删除字典类型
     *
     * @param {DeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:dict:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto): Promise<void> {

        await this.dictTypeService.delete(body)

    }

    /**
     * 批量删除字典类型
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:dict:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto): Promise<void> {

        await this.dictTypeService.batchDelete(body)

    }

}
