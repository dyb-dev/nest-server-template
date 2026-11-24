/*
 * @FileDesc: Cron 表达式装饰器
 */

import { registerDecorator } from "class-validator"

import { isCronExpression } from "@/utils"

import type { ValidationOptions } from "class-validator"

/** Cron 表达式装饰器 */
export type TIsCronExpressionDecorator = (target: object, propertyKey: string) => void

/**
 * Cron 表达式装饰器
 *
 * @param {ValidationOptions} validationOptions 校验选项
 * @returns {TIsCronExpressionDecorator} 属性装饰器
 */
export const IsCronExpression = (validationOptions?: ValidationOptions): TIsCronExpressionDecorator => {

    return (target, propertyKey) => {

        registerDecorator({
            name: "isCronExpression",
            target: target.constructor,
            propertyName: propertyKey,
            options: validationOptions,
            validator: {
                validate: cronExpression => isCronExpression(cronExpression),
                defaultMessage: () => "Cron 表达式不合法"
            }
        })

    }

}
