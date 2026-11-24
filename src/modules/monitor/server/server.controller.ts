/*
 * @FileDesc: 服务器监控控制器
 */

import { Inject } from "@nestjs/common"

import { Controller, Get, Permission } from "@/decorators"

import { GetInfoResponseDto } from "./server.dto"
import { ServerService } from "./server.service"

/** 服务器监控控制器 */
@Controller()
export class ServerController {

    /** 服务器监控服务 */
    @Inject(ServerService)
    private readonly serverService: ServerService

    /**
     * 获取服务器信息
     *
     * @returns {Promise<GetInfoResponseDto>} 服务器信息
     */
    @Permission("system:server:read")
    @Get()
    public async getInfo (): Promise<GetInfoResponseDto> {

        const data = await this.serverService.getInfo()

        return data

    }

}
