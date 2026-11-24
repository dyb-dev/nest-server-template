/*
 * @FileDesc: 参数配置控制器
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
} from "./config.dto"
import { ConfigService } from "./config.service"

import type { SysConfig } from "@/prisma/client"
import type { Request } from "express"

/** 参数配置控制器 */
@Controller()
export class ConfigController {

    /** 参数配置服务 */
    @Inject(ConfigService)
    private readonly configService: ConfigService

    /**
     * 获取参数配置列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<SysConfig[]>} 配置列表
     */
    @Permission("system:config:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<SysConfig[]> {

        const data = await this.configService.getList(query)

        return data

    }

    /**
     * 获取分页参数配置列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<SysConfig>>} 配置列表和总数
     */
    @Permission("system:config:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<SysConfig>> {

        const data = await this.configService.getPageList(query)

        return data

    }

    /**
     * 获取参数配置详情
     *
     * @param {GetDetailRequestDto} query 查询参数
     * @returns {Promise<SysConfig>} 配置详情
     */
    @Permission("system:config:read")
    @Get()
    public async getDetail (@Query() query: GetDetailRequestDto): Promise<SysConfig> {

        const data = await this.configService.getDetail(query)

        return data

    }

    /**
     * 创建参数配置
     *
     * @param {CreateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:config:create")
    @Post()
    public async create (@Body() body: CreateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.configService.create(body, user)

    }

    /**
     * 更新参数配置
     *
     * @param {UpdateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:config:update")
    @Post()
    public async update (@Body() body: UpdateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.configService.update(body, user)

    }

    /**
     * 删除参数配置
     *
     * @param {DeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:config:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto): Promise<void> {

        await this.configService.delete(body)

    }

    /**
     * 批量删除参数配置
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:config:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto): Promise<void> {

        await this.configService.batchDelete(body)

    }

}
