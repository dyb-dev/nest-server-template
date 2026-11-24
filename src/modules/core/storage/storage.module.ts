/*
 * @FileDesc: 存储模块
 */

import { StorageModule as NestStorageModule, LocalDisk, S3Disk } from "@nestjs/storage"

import type { DynamicModule } from "@nestjs/common"

const {
    DEV,
    VITE_STORAGE_ROOT,
    VITE_STORAGE_ENDPOINT,
    VITE_STORAGE_REGION,
    VITE_STORAGE_PUBLIC_BUCKET,
    VITE_STORAGE_PUBLIC_ACCESS_KEY_ID,
    VITE_STORAGE_PUBLIC_ACCESS_KEY_SECRET
} = import.meta.env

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
                        [PUBLIC_DISK_NAME]: DEV
                            ? new LocalDisk({
                                // 根目录
                                root: VITE_STORAGE_ROOT
                            })
                            : new S3Disk({
                                // 地址
                                endpoint: VITE_STORAGE_ENDPOINT,
                                // 地域
                                region: VITE_STORAGE_REGION,
                                // 桶名称
                                bucket: VITE_STORAGE_PUBLIC_BUCKET,
                                // 账号凭证
                                credentials: {
                                    accessKeyId: VITE_STORAGE_PUBLIC_ACCESS_KEY_ID,
                                    secretAccessKey: VITE_STORAGE_PUBLIC_ACCESS_KEY_SECRET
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
