/*
 * @FileDesc: 全局类型声明
 */

import type { SysUser } from "@/prisma/client"

declare global {
    declare namespace Express {
        interface Request {
            /** 开始时间 (时间戳) */
            startTime: number
            /** 请求 ID */
            id: string
            /**
             * 已脱敏的参数
             * - GET: request.query
             * - POST: request.body
             */
            maskedParams: Record<string, any>
            /** 地理位置 */
            location?: string | null
            /** 浏览器 */
            browser?: string | null
            /** 操作系统 */
            os?: string | null
            /** 用户信息 */
            user?: Pick<SysUser, "id" | "username">
        }
    }
}
