/*
 * @FileDesc: 表单工具函数
 */

/** 导出 身份证工具函数 */
export * from "./identityCard"

import { CronExpressionParser } from "cron-parser"

/**
 * FUN: 是否为手机号
 *
 * @author dyb-dev
 * @date 2025-03-08 13:23:06
 * @param {string} phone 手机号
 * @returns {*}  {boolean} 是否为手机号
 */
export const isPhoneNumber = (phone: string): boolean => /^1[3456789]\d{9}$/.test(phone)

/**
 * FUN: 是否为邮箱
 *
 * @author dyb-dev
 * @date 2025-03-08 13:23:28
 * @param {string} email 邮箱
 * @returns {*}  {boolean} 是否为邮箱
 */
export const isEmail = (email: string): boolean => /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(email)

/**
 * FUN: 是否为 Cron 表达式
 * - 非 6 位（秒 分 时 日 月 周）、空串、日与星期同时设置 均视为不合法
 *
 * @author dyb-dev
 * @date 2026-10-24 12:27:31
 * @param {string} cronExpression Cron 表达式
 * @returns {*}  {boolean} 是否为 Cron 表达式
 */
export const isCronExpression = (cronExpression: string): boolean => {

    try {

        CronExpressionParser.parse(cronExpression, { strict: true })
        return true

    }
    catch {

        return false

    }

}
