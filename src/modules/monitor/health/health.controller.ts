/*
 * @FileDesc: 健康检查控制器
 */

import { Inject } from "@nestjs/common"

import { Controller, Get, Public } from "@/decorators"

import { CheckResponseDto } from "./health.dto"
import { HealthService } from "./health.service"

/** 健康检查控制器 */
@Controller()
export class HealthController {

    /** 健康检查服务 */
    @Inject(HealthService)
    private readonly healthService: HealthService

    /**
     * 健康检查
     *
     * @returns {Promise<CheckResponseDto>} 健康检查结果
     */
    @Public()
    @Get()
    public async check (): Promise<CheckResponseDto> {

        const result = await this.healthService.check()

        return result

    }

}
