/*
 * @FileDesc: 加解密控制器
 */

import { Controller, Get, Public } from "@/decorators"

import { GetPublicSecretResponseDto } from "./crypto.dto"

/** 加解密控制器 */
@Controller()
export class CryptoController {

    /**
     * 获取 RSA 公钥
     *
     * @returns {GetPublicSecretResponseDto} RSA 公钥响应 DTO
     */
    @Public()
    @Get()
    public getPublicSecret (): GetPublicSecretResponseDto {

        const data: GetPublicSecretResponseDto = {
            publicSecret: import.meta.env.VITE_RSA_PUBLIC_SECRET
        }

        return data

    }

}
