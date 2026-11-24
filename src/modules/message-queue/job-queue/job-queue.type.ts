/*
 * @FileDesc: 定时任务队列类型
 */

import type { SysJob } from "@/prisma/client"

/** 队列任务数据 */
export type TQueueJobData = Pick<SysJob, "id" | "name" | "invokeTarget" | "isSystem">
