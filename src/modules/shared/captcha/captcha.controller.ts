/*
 * @FileDesc: 验证码控制器
 */

import { Inject } from "@nestjs/common"

import { Controller, Get, Public } from "@/decorators"

import { GetResponseDto } from "./captcha.dto"
import { CaptchaService } from "./captcha.service"

/** 验证码控制器 */
@Controller()
export class CaptchaController {

    /** 验证码服务 */
    @Inject(CaptchaService)
    private readonly captchaService: CaptchaService

    /**
     * 获取验证码
     *
     * @returns {Promise<GetResponseDto>} 获取验证码 响应 DTO
     */
    @Public()
    @Get()
    public async get (): Promise<GetResponseDto> {

        const data = await this.captchaService.get()

        return data

    }

}
