/*
 * @FileDesc: 环境变量类型声明
 */

declare namespace NodeJS {
    interface ProcessEnv {
        // #region CODE: 开发环境 & 生产环境 环境变量

        /** 全局前缀 默认: api */
        readonly GLOBAL_PREFIX: string
        /** 端口号 默认: 3000 */
        readonly PORT: string
        /** CSRF 令牌密钥 */
        readonly CSRF_TOKEN_SECRET: string
        /** 访问令牌密钥 */
        readonly ACCESS_TOKEN_SECRET: string
        /** 刷新令牌密钥 */
        readonly REFRESH_TOKEN_SECRET: string
        /** HMAC 密钥 */
        readonly HMAC_SECRET: string
        /** AES 密钥（64 个 hex 字符） */
        readonly AES_SECRET: string
        /** RSA 公钥 (PKCS#8 PEM 格式) */
        readonly RSA_PUBLIC_SECRET: string
        /** RSA 私钥 (PKCS#8 PEM 格式) */
        readonly RSA_PRIVATE_SECRET: string
        /**
         * 数据库连接 URL
         * - 格式: postgresql://用户名:密码@主机:端口/数据库名?schema=模式
         */
        readonly DATABASE_URL: string
        /**
         * 缓存连接 URL
         * - 格式: redis://用户名:密码@主机:端口/数据库编号
         */
        readonly CACHE_URL: string

        // #endregion

        // #region CODE: 开发环境 环境变量

        /** 本地存储根目录 默认: storage */
        readonly STORAGE_ROOT: string

        // #endregion

        // #region CODE: 生产环境 环境变量

        /** 对象存储地址 */
        readonly STORAGE_ENDPOINT: string
        /** 对象存储地域 */
        readonly STORAGE_REGION: string
        /** 对象存储公共桶名称 */
        readonly STORAGE_PUBLIC_BUCKET: string
        /** 对象存储公共桶 AccessKey ID */
        readonly STORAGE_PUBLIC_ACCESS_KEY_ID: string
        /** 对象存储公共桶 AccessKey Secret */
        readonly STORAGE_PUBLIC_ACCESS_KEY_SECRET: string

        // #endregion
    }
}
