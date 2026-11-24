/*
 * @FileDesc: 加解密拦截器
 */

import { Injectable, Inject, StreamableFile } from "@nestjs/common"
import { Reflector } from "@nestjs/core"
import { map } from "rxjs"

import { CRYPTO_KEY } from "@/decorators"
import { CryptoRequestDto, CryptoResponseDto } from "@/dtos"
import { CryptoService } from "@/modules"

import type { NestInterceptor, ExecutionContext, CallHandler } from "@nestjs/common"
import type { Request } from "express"
import type { Observable } from "rxjs"

/** 加解密拦截器 */
@Injectable()
export class CryptoInterceptor implements NestInterceptor {

    /** 反射器 */
    @Inject(Reflector)
    private readonly reflector: Reflector

    /** 加解密服务 */
    @Inject(CryptoService)
    private readonly cryptoService: CryptoService

    public intercept (context: ExecutionContext, next: CallHandler): Observable<StreamableFile | null | void | CryptoResponseDto> {

        const isCrypto = this.reflector.getAllAndOverride<boolean>(CRYPTO_KEY, [context.getHandler(), context.getClass()])

        // 是否启用加解密
        if (!isCrypto) {

            return next.handle()

        }

        const httpContext = context.switchToHttp()
        const request = httpContext.getRequest<Request>()
        const body = request.body as CryptoRequestDto
        const { decryptedData, aesSecret } = this.cryptoService.decryptRequestData(body)
        request.body = decryptedData

        return next.handle().pipe(
            map((data: StreamableFile | unknown) => {

                if (data instanceof StreamableFile || data === null || data === void 0) {

                    return data

                }

                const encryptedData = this.cryptoService.encryptResponseData(data, aesSecret)
                return encryptedData

            })
        )

    }

}
