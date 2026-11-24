/*
 * @FileDesc: 文件控制器
 */

import { randomUUID } from "node:crypto"

import { ParseFilePipe, UploadedFile, UseInterceptors } from "@nestjs/common"
import { FileInterceptor } from "@nestjs/platform-express"
import { uploadToDisk } from "@nestjs/storage"
import { fileTypeFromBuffer } from "file-type"

import { Controller, Post } from "@/decorators"

import { PUBLIC_DISK_NAME } from "../../core"

import { UploadPublicResponseDto } from "./file.dto"
import { MapUploadExceptionInterceptor } from "./file.interceptor"

import type { StoredUpload } from "@nestjs/storage"

/** 文件控制器 */
@Controller()
export class FileController {

    /**
     * 上传公共文件
     *
     * @param {StoredUpload} file 已存储的文件
     * @returns {UploadPublicResponseDto} 上传公共文件 响应 DTO
     */
    @UseInterceptors(
        MapUploadExceptionInterceptor,
        FileInterceptor("file", {
            // 存储引擎
            storage: uploadToDisk({
                // 磁盘
                disk: PUBLIC_DISK_NAME,
                // 存储 key
                key: file => `uploads/${randomUUID()}${file.extension}`,
                // 文件类型集合
                contentTypes: [
                    "image/jpeg",
                    "image/png",
                    "image/webp",
                    "image/gif",

                    "application/pdf",

                    "video/mp4",
                    "video/webm",
                    "video/quicktime",

                    "audio/mpeg",
                    "audio/ogg",
                    "audio/x-m4a",
                    "audio/wav"
                ],
                // 检测文件类型
                detectContentType: async bytes => {

                    try {

                        const result = await fileTypeFromBuffer(bytes)
                        return result?.mime

                    }
                    catch {

                        return void 0

                    }

                },
                // 缓存控制元数据
                cacheControl: "public, max-age=2592000, immutable"
            }),
            // 限制
            limits: {
                // 单文件大小
                fileSize: 10 * 1024 * 1024,
                // 文件数量
                files: 1,
                // 非文件字段数量
                fields: 0
            }
        })
    )
    @Post()
    public uploadPublic (@UploadedFile(new ParseFilePipe()) file: StoredUpload): UploadPublicResponseDto {

        return {
            path: file.key
        }

    }

}
