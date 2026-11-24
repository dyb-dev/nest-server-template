/*
 * @FileDesc: 缓存监控控制器
 */

import { Body, Controller, Get, Inject, Post, Query } from "@nestjs/common"

import { Permission } from "@/decorators"

import {
    DeleteByKeyRequestDto,
    DeleteByNameRequestDto,
    GetInfoResponseDto,
    GetKeyListRequestDto,
    GetValueRequestDto
} from "./cache.dto"
import { CacheService } from "./cache.service"

/** 缓存监控控制器 */
@Controller("cache")
export class CacheController {

    /** 缓存监控服务 */
    @Inject(CacheService)
    private readonly cacheService: CacheService

    /**
     * 获取缓存信息
     *
     * @returns {Promise<GetInfoResponseDto>} 缓存信息
     */
    @Permission("system:cache:read")
    @Get("getInfo")
    public async getInfo (): Promise<GetInfoResponseDto> {

        const data = await this.cacheService.getInfo()

        return data

    }

    /**
     * 获取缓存名称列表
     *
     * @returns {Promise<string[]>} 缓存名称列表
     */
    @Permission("system:cache:read")
    @Get("getNameList")
    public async getNameList (): Promise<string[]> {

        const data = await this.cacheService.getNameList()

        return data

    }

    /**
     * 获取缓存键名列表
     *
     * @param {GetKeyListRequestDto} query 请求参数
     * @returns {Promise<string[]>} 缓存键名列表
     */
    @Permission("system:cache:read")
    @Get("getKeyList")
    public async getKeyList (@Query() query: GetKeyListRequestDto): Promise<string[]> {

        const data = await this.cacheService.getKeyList(query)

        return data

    }

    /**
     * 获取缓存键值
     *
     * @param {GetValueRequestDto} query 请求参数
     * @returns {Promise<unknown>} 缓存键值
     */
    @Permission("system:cache:read")
    @Get("getValue")
    public async getValue (@Query() query: GetValueRequestDto): Promise<unknown> {

        const data = await this.cacheService.getValue(query)

        return data

    }

    /**
     * 删除缓存名称
     *
     * @param {DeleteByNameRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:cache:delete")
    @Post("deleteByName")
    public async deleteByName (@Body() body: DeleteByNameRequestDto): Promise<void> {

        await this.cacheService.deleteByName(body)

    }

    /**
     * 删除缓存键
     *
     * @param {DeleteByKeyRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Permission("system:cache:delete")
    @Post("deleteByKey")
    public async deleteByKey (@Body() body: DeleteByKeyRequestDto): Promise<void> {

        await this.cacheService.deleteByKey(body)

    }

    /**
     * 清空所有缓存
     *
     * @returns {Promise<void>}
     */
    @Permission("system:cache:delete")
    @Post("deleteAll")
    public async deleteAll (): Promise<void> {

        await this.cacheService.deleteAll()

    }

}
