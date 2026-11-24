/*
 * @FileDesc: 捕获错误装饰器
 */

import { PinoLogger } from "nestjs-pino"

/** 捕获错误装饰器 */
export type TCatchErrorDecorator = <Method extends (this: object, ...args: never[]) => void | Promise<void>>(
    target: object,
    propertyKey: string | symbol,
    descriptor: TypedPropertyDescriptor<Method>
) => TypedPropertyDescriptor<Method> | void

/**
 * 捕获错误装饰器
 * - 仅支持返回 `void` 或 `Promise<void>` 的方法
 * - 多个装饰器时，该装饰器应声明在最上方
 * - 错误不会继续向外抛出，调用方无法感知
 *
 * @returns {TCatchErrorDecorator} 方法装饰器
 */
export const CatchError = (): TCatchErrorDecorator => {

    return (target, propertyKey, descriptor) => {

        const original = descriptor.value

        if (typeof original !== "function") {

            const className = typeof target === "function" ? target.name : target.constructor.name
            throw new Error(
                `@${CatchError.name} can only be applied to methods, but ${className}.${String(propertyKey)} is not a method`
            )

        }

        descriptor.value = function (...args) {

            const onError = (error: unknown): void => {

                const className = typeof this === "function" ? this.name : this.constructor.name
                PinoLogger.root.child({ context: className }).error(error, `[${String(propertyKey)}] failed`)

            }

            try {

                const result = original.apply(this, args)

                if (result instanceof Promise) {

                    return result.catch(onError)

                }

            }
            catch (error) {

                onError(error)

            }

        } as typeof original

    }

}
