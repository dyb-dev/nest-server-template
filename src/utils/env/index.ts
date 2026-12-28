/*
 * @FileDesc: 环境工具函数
 */

/**
 * FUN: 是否为开发环境
 *
 * @author dyb-dev
 * @date 2026-12-29 12:13:59
 * @returns {*}  {boolean} 是否为开发环境
 */
export const isDevEnv = (): boolean => process.env.NODE_ENV === "development"
