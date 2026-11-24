/*
 * @FileDesc: 进程错误模块
 */

import { ProcessErrorService } from "./process-error.service"

import type { DynamicModule } from "@nestjs/common"

/** 进程错误模块 */
export class ProcessErrorModule {

    static forRoot (): DynamicModule {

        return {
            module: ProcessErrorModule,
            global: true,
            providers: [ProcessErrorService],
            exports: [ProcessErrorService]
        }

    }

}
