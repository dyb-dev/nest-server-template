/*
 * @FileDesc: 认证控制器
 */

import { Body, Inject, Req, Res } from "@nestjs/common"

import { Public, Cookies, Controller, Post } from "@/decorators"

import { RegisterRequestDto, LoginRequestDto } from "./auth.dto"
import { AuthService } from "./auth.service"

import type { SysUser } from "@/prisma/client"
import type { Request, Response } from "express"

/** 认证控制器 */
@Controller()
export class AuthController {

    /** 认证服务 */
    @Inject(AuthService)
    private readonly authService: AuthService

    /**
     * 用户注册
     *
     * @param {RegisterRequestDto} body 请求体
     * @returns {Promise<void>}
     */
    @Public()
    @Post()
    public async register (@Body() body: RegisterRequestDto): Promise<void> {

        await this.authService.register(body)

    }

    /**
     * 用户登录
     *
     * @param {Request} request 请求对象
     * @param {Response} response 响应对象
     * @param {LoginRequestDto} body 请求体
     * @returns {Promise<Omit<SysUser, "password" | "deletedAt">>} 用户信息
     */
    @Public()
    @Post()
    public async login (
        @Req() request: Request,
        @Res({ passthrough: true }) response: Response,
        @Body() body: LoginRequestDto
    ): Promise<Omit<SysUser, "password" | "deletedAt">> {

        const user = await this.authService.login(request, response, body)
        return user

    }

    /**
     * 刷新访问令牌和刷新令牌
     *
     * @param {Request} request 请求对象
     * @param {Response} response 响应对象
     * @param {Record<string, string>} cookies Cookie 对象
     * @returns {Promise<void>}
     */
    @Public()
    @Post()
    public async refreshTokens (
        @Req() request: Request,
        @Res({ passthrough: true }) response: Response,
        @Cookies() cookies: Record<string, string>
    ): Promise<void> {

        await this.authService.refreshTokens(request, response, cookies[this.authService.REFRESH_TOKEN_COOKIE_NAME])

    }

    /**
     * 用户登出
     *
     * @param {Response} response 响应对象
     * @param {Record<string, string>} cookies Cookie 对象
     * @returns {Promise<void>}
     */
    @Post()
    public async logout (
        @Res({ passthrough: true }) response: Response,
        @Cookies() cookies: Record<string, string>
    ): Promise<void> {

        await this.authService.logout(response, cookies[this.authService.REFRESH_TOKEN_COOKIE_NAME])

    }

}
