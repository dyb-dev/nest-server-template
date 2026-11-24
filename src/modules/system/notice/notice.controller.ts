/*
 * @FileDesc: 通知公告控制器
 */

import { Body, Query, Inject } from "@nestjs/common"

import { Controller, Get, Post, Permission, User } from "@/decorators"
import { PaginationResponseDto } from "@/dtos"

import {
    CreateRequestDto,
    UpdateRequestDto,
    GetListRequestDto,
    GetPageListRequestDto,
    GetDetailRequestDto,
    DeleteRequestDto,
    BatchDeleteRequestDto
} from "./notice.dto"
import { NoticeService } from "./notice.service"

import type { SysNotice } from "@/prisma/client"
import type { Request } from "express"

/** 通知公告控制器 */
@Controller()
export class NoticeController {

    /** 通知公告服务 */
    @Inject(NoticeService)
    private readonly noticeService: NoticeService

    /**
     * 获取通知公告列表
     *
     * @param {GetListRequestDto} query 查询参数
     * @returns {Promise<SysNotice[]>} 公告列表
     */
    @Permission("system:notice:read")
    @Get()
    public async getList (@Query() query: GetListRequestDto): Promise<SysNotice[]> {

        const data = await this.noticeService.getList(query)

        return data

    }

    /**
     * 获取分页通知公告列表
     *
     * @param {GetPageListRequestDto} query 查询参数
     * @returns {Promise<PaginationResponseDto<SysNotice>>} 公告列表和总数
     */
    @Permission("system:notice:read")
    @Get()
    public async getPageList (@Query() query: GetPageListRequestDto): Promise<PaginationResponseDto<SysNotice>> {

        const data = await this.noticeService.getPageList(query)

        return data

    }

    /**
     * 获取通知公告详情
     *
     * @param {GetDetailRequestDto} query 查询参数
     * @returns {Promise<SysNotice>} 公告详情
     */
    @Permission("system:notice:read")
    @Get()
    public async getDetail (@Query() query: GetDetailRequestDto): Promise<SysNotice> {

        const data = await this.noticeService.getDetail(query)

        return data

    }

    /**
     * 创建通知公告
     *
     * @param {CreateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:notice:create")
    @Post()
    public async create (@Body() body: CreateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.noticeService.create(body, user)

    }

    /**
     * 更新通知公告
     *
     * @param {UpdateRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Permission("system:notice:update")
    @Post()
    public async update (@Body() body: UpdateRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.noticeService.update(body, user)

    }

    /**
     * 删除通知公告
     *
     * @param {DeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:notice:delete")
    @Post()
    public async delete (@Body() body: DeleteRequestDto): Promise<void> {

        await this.noticeService.delete(body)

    }

    /**
     * 批量删除通知公告
     *
     * @param {BatchDeleteRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:notice:delete")
    @Post()
    public async batchDelete (@Body() body: BatchDeleteRequestDto): Promise<void> {

        await this.noticeService.batchDelete(body)

    }

}
