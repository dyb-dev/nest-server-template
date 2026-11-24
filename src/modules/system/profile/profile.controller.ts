/*
 * @FileDesc: 个人主页控制器
 */

import { Body, Inject } from "@nestjs/common"

import { Controller, Get, Post, User } from "@/decorators"

import { UpdatePasswordRequestDto, UpdateAvatarRequestDto, UpdateInfoRequestDto } from "./profile.dto"
import { ProfileService } from "./profile.service"

import type { SysUser } from "@/prisma/client"
import type { Request } from "express"

/** 个人主页控制器 */
@Controller()
export class ProfileController {

    /** 个人主页服务 */
    @Inject(ProfileService)
    private readonly profileService: ProfileService

    /**
     * 获取个人信息
     *
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<Omit<SysUser, "password" | "deletedAt">>} 用户详情
     */
    @Get()
    public async getInfo (@User() user: Request["user"]): Promise<Omit<SysUser, "password" | "deletedAt">> {

        const data = await this.profileService.getInfo(user)

        return data

    }

    /**
     * 更新个人信息
     *
     * @param {UpdateInfoRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Post()
    public async updateInfo (@Body() body: UpdateInfoRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.profileService.updateInfo(body, user)

    }

    /**
     * 更新密码
     *
     * @param {UpdatePasswordRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Post()
    public async updatePassword (@Body() body: UpdatePasswordRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.profileService.updatePassword(body, user)

    }

    /**
     * 更新头像
     *
     * @param {UpdateAvatarRequestDto} body 请求体
     * @param {Request["user"]} user 当前用户
     * @returns {Promise<void>}
     */
    @Post()
    public async updateAvatar (@Body() body: UpdateAvatarRequestDto, @User() user: Request["user"]): Promise<void> {

        await this.profileService.updateAvatar(body, user)

    }

}
