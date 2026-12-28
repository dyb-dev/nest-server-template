/*
 * @FileDesc: 存储模块
 */

import { StorageModule as NestStorageModule, LocalDisk, S3Disk } from "@nestjs/storage"

import { isDevEnv } from "@/utils"

import type { DynamicModule } from "@nestjs/common"

const {
    STORAGE_ROOT,
    STORAGE_ENDPOINT,
    STORAGE_REGION,
    STORAGE_PUBLIC_BUCKET,
    STORAGE_PUBLIC_ACCESS_KEY_ID,
    STORAGE_PUBLIC_ACCESS_KEY_SECRET
} = process.env

/** 公共磁盘名称 */
export const PUBLIC_DISK_NAME: string = "public"

/** 存储模块 */
export class StorageModule {

    static forRoot (): DynamicModule {

        return {
            module: StorageModule,
            global: true,
            imports: [
                NestStorageModule.forRoot({
                    // 默认磁盘
                    default: PUBLIC_DISK_NAME,
                    // 磁盘集合
                    disks: {
                        [PUBLIC_DISK_NAME]: isDevEnv()
                            ? new LocalDisk({
                                // 根目录
                                root: STORAGE_ROOT
                            })
                            : new S3Disk({
                                // 地址
                                endpoint: STORAGE_ENDPOINT,
                                // 地域
                                region: STORAGE_REGION,
                                // 桶名称
                                bucket: STORAGE_PUBLIC_BUCKET,
                                // 账号凭证
                                credentials: {
                                    accessKeyId: STORAGE_PUBLIC_ACCESS_KEY_ID,
                                    secretAccessKey: STORAGE_PUBLIC_ACCESS_KEY_SECRET
                                },
                                // 是否重试
                                retry: false,
                                // 超时时间
                                timeout: "50s"
                            })
                    }
                })
            ],
            exports: [NestStorageModule]
        }

    }

}
