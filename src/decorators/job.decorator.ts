/*
 * @FileDesc: 定时任务装饰器
 */

import { SetMetadata } from "@nestjs/common"

import type { CustomDecorator } from "@nestjs/common"

/** 定时任务装饰器 Key */
export const JOB_KEY = Symbol("Job")

/**
 * 定时任务装饰器
 *
 * @param {string} invokeTarget 调用目标
 * @returns {CustomDecorator<typeof JOB_KEY>} 方法装饰器
 */
export const Job = (invokeTarget: string): CustomDecorator<typeof JOB_KEY> => SetMetadata(JOB_KEY, invokeTarget)
