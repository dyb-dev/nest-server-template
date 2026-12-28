/*
 * @FileDesc: 加载环境变量
 */

import dotenv from "dotenv"

dotenv.config({
    // 文件路径
    path: [`.env.${process.env.NODE_ENV}`, ".env"],
    // 是否抑制日志输出
    quiet: true
})
