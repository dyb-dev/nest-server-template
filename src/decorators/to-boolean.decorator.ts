/*
 * @FileDesc: ToBoolean 装饰器
 */

import { Transform } from "class-transformer"

/**
 * ToBoolean 装饰器
 *
 * @returns {PropertyDecorator} 属性装饰器
 */
export const ToBoolean = (): PropertyDecorator => {

    return Transform(({ value }) => {

        if (value === "true") {

            return true

        }
        if (value === "false") {

            return false

        }
        return value

    })

}
