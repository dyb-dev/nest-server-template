/*
 * @FileDesc: 路由装饰器
 */

import { Controller as NestController, Get as NestGet, Post as NestPost } from "@nestjs/common"
import { kebabCase } from "es-toolkit"

import type { ControllerOptions } from "@nestjs/common"

/**
 * 控制器装饰器
 * - 默认值使用类名解析，其余行为与 Nest 原装饰器一致
 *
 * @param {(string | string[] | ControllerOptions)} [pathOrOptions] 路径或选项
 * @returns {ClassDecorator} 类装饰器
 */
export const Controller = (pathOrOptions?: string | string[] | ControllerOptions): ClassDecorator => {

    return target => {

        const options: ControllerOptions =
            typeof pathOrOptions === "string" || Array.isArray(pathOrOptions) ? { path: pathOrOptions } : { ...pathOrOptions }

        options.path ??= kebabCase(target.name.replace(/Controller$/, ""))

        return NestController(options)(target)

    }

}

/** 路由装饰器 */
export type TRouteDecorator = <Method>(
    target: object,
    propertyKey: string,
    descriptor: TypedPropertyDescriptor<Method>
) => TypedPropertyDescriptor<Method> | void

/**
 * 创建路由装饰器
 *
 * @param {typeof NestGet} nestDecorator Nest 装饰器
 * @returns {((path?: Parameters<typeof NestGet>[0]) => TRouteDecorator)} 返回 路由装饰器 的函数
 */
const createRouteDecorator = (nestDecorator: typeof NestGet): ((path?: Parameters<typeof NestGet>[0]) => TRouteDecorator) => {

    return path => (target, propertyKey, descriptor) => nestDecorator(path ?? propertyKey)(target, propertyKey, descriptor)

}

/**
 * GET 装饰器
 * - 默认值使用方法名，其余行为与 Nest 原装饰器一致
 */
export const Get = createRouteDecorator(NestGet)

/**
 * POST 装饰器
 * - 默认值使用方法名，其余行为与 Nest 原装饰器一致
 */
export const Post = createRouteDecorator(NestPost)
