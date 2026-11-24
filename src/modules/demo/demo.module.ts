/*
 * @FileDesc: Demo 模块
 */

import { Module } from "@nestjs/common"

import { DemoController } from "./demo.controller"
import { ConfigurableModuleClass } from "./demo.module-definition"
import { DemoService } from "./demo.service"

/** Demo 模块 */
@Module({
    controllers: [DemoController],
    providers: [DemoService],
    exports: [DemoService]
})
export class DemoModule extends ConfigurableModuleClass {}
