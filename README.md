# Nest-Server-Template

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://zh.wikipedia.org/wiki/MIT%E8%A8%B1%E5%8F%AF%E8%AD%89)

## 项目简介

Nest-Server-Template 是一个面向现代企业级应用的服务端开发模板，基于 Nest.js、PostgreSQL、Prisma ORM、Redis 构建，开箱即用，配合规范化的工程结构与编码约束，帮助团队快速搭建稳定、安全、可扩展的服务端应用。

## 功能特性

### 架构与规范

- **模块化**：`Auth` / `Core` / `Shared` / `System` / `Monitor` / `Scheduler` / `MessageQueue` 七类模块
- **模块结构**：`Controller` / `DTO` / `Module` / `Repository` / `Service` 五层结构
- **模块示例**：内置 `demo` 模块，展示模块的标准结构
- **声明式事务**：通过装饰器声明事务边界，无需手动管理
- **异常处理**：全局捕获并处理异常，返回规范化的错误响应
- **响应格式**：内置业务响应码体系，响应数据结构一致
- **通用 DTO**：封装响应、分页、加解密、验证码等通用 DTO
- **软删除**：基于时间戳实现，避免唯一索引冲突

### 认证与权限

- **双令牌认证**：`Access Token` + `Refresh Token`，兼顾安全性与登录体验
- **RBAC 鉴权**：基于角色与权限标识控制接口访问
- **图形验证码**：支持生成与校验
- **凭证哈希存储**：凭证单向哈希存储，数据库不保留明文

### 系统管理

- **组织与权限**：用户、角色、菜单、部门、岗位管理
- **基础数据**：字典类型、字典数据、参数配置管理
- **消息与个人**：通知公告管理、个人中心

### 安全防护

- **端到端加密**：`RSA` + `AES` 混合加解密请求与响应数据
- **CSRF 防护**：采用 Double Submit Cookie 方案
- **防重放攻击**：基于时间戳与随机数校验请求唯一性
- **接口限流**：限制接口访问频率
- **安全响应头**：配置安全相关的 HTTP 响应头，防范常见 Web 攻击
- **真实 IP 识别**：准确获取客户端真实 IP；生产环境可对接 `Nginx`
- **敏感信息脱敏**：日志与响应中的敏感字段自动脱敏
- **字段加密存储**：敏感字段 `AES` 加密入库，读取时解密

### 监控审计

- **操作审计**：记录登录、操作、定时任务日志
- **在线会话**：集中管理登录会话，支持强制下线
- **服务器监控**：监控服务器硬件与运行状态
- **缓存监控**：监控缓存运行状态与缓存数据
- **访问环境识别**：识别 IP 属地、浏览器与操作系统

### 基础能力

- **缓存管理**：支持多层缓存
- **消息队列**：封装通用队列模块
- **定时调度**：支持定时任务管理与调度执行
- **文件存储**：开发环境对接本地存储，生产环境对接对象存储
- **日志管理**：结构化日志，开发环境美化输出；生产环境可对接 `Alloy` + `Loki` + `Grafana` 日志系统

### 部署与运行

- **灵活部署**：支持单机与分布式部署；生产环境可使用 `PM2` / `Docker` / `Kubernetes` 实施
- **健康检查**：支持服务健康检查；生产环境可对接容器探针与负载均衡
- **优雅退出**：捕获未处理的异常与 Promise 拒绝，记录 `fatal` 日志并尝试优雅退出
- **环境变量**：`.env` / `.env.development` / `.env.production` 分环境管理变量

### 工程化

- **开发体验**：热更新开发，生产构建编译压缩
- **代码规范**：统一格式化与静态检查，提交前自动校验
- **版本发布**：一键升级版本并提交
- **类型安全**：全量 `TypeScript`，严格类型推导
- **编辑器集成**：内置 `VS Code` 推荐扩展与工作区配置
- **数据库工具链**：封装 `Prisma` 迁移、种子数据与可视化管理命令，区分开发与生产环境

## 目录结构

```md
nest-server-template
├── prisma/
│   ├── migrations/ # 数据库迁移文件
│   ├── schema.prisma # 数据模型定义
│   └── seed.ts # 种子数据脚本
├── src/
│   ├── constants/ # 通用常量
│   ├── decorators/ # 通用装饰器
│   ├── dtos/ # 通用 DTO
│   ├── exception-filters/ # 通用异常过滤器
│   ├── exceptions/ # 通用异常类
│   ├── guards/ # 通用守卫
│   ├── interceptors/ # 通用拦截器
│   ├── middlewares/ # 通用中间件
│   ├── modules/
│   │   ├── auth/ # 认证模块
│   │   ├── core/ # 核心模块
│   │   │   ├── cache/ # Redis 缓存
│   │   │   ├── database/ # Prisma 数据库
│   │   │   ├── logger/ # Pino 日志
│   │   │   ├── message-queue/ # 消息队列配置
│   │   │   ├── process-error/ # 进程异常处理
│   │   │   └── storage/ # 文件存储配置
│   │   ├── demo/ # 示例模块
│   │   ├── message-queue/ # 消息队列模块
│   │   │   └── job-queue/ # 定时任务队列
│   │   ├── monitor/ # 监控模块
│   │   │   ├── cache/ # 缓存监控
│   │   │   ├── health/ # 健康检查
│   │   │   ├── login-log/ # 登录日志
│   │   │   ├── login-session/ # 在线会话
│   │   │   ├── operation-log/ # 操作日志
│   │   │   └── server/ # 服务器监控
│   │   ├── scheduler/ # 调度模块
│   │   │   ├── job/ # 定时任务
│   │   │   └── job-log/ # 任务日志
│   │   ├── shared/ # 共享模块
│   │   │   ├── captcha/ # 图形验证码
│   │   │   ├── crypto/ # 加解密服务
│   │   │   ├── csrf/ # CSRF 服务
│   │   │   ├── file/ # 文件上传
│   │   │   ├── location/ # IP 定位
│   │   │   ├── permission/ # 权限服务
│   │   │   ├── replay/ # 防重放服务
│   │   │   └── user-agent/ # UA 解析
│   │   └── system/ # 系统模块
│   │       ├── config/ # 参数配置
│   │       ├── dept/ # 部门管理
│   │       ├── dict-type/ # 字典类型
│   │       ├── dict-item/ # 字典数据
│   │       ├── menu/ # 菜单管理
│   │       ├── notice/ # 通知公告
│   │       ├── post/ # 岗位管理
│   │       ├── profile/ # 个人中心
│   │       ├── role/ # 角色管理
│   │       ├── user/ # 用户管理
│   │       └── ... # 用户角色/岗位/部门关系等
│   ├── pipes/ # 通用管道
│   ├── types/ # 通用类型
│   ├── utils/ # 通用工具函数
│   ├── app.module.ts # 根模块
│   └── main.ts # 应用入口
├── .env # 公共环境变量
├── .env.development # 开发环境变量
├── .env.production # 生产环境变量
├── prisma.config.ts # Prisma 配置
└── vite.config.ts # Vite 配置
```

## 环境要求

| 工具       | 版本要求             |
| ---------- | -------------------- |
| Node.js    | `>= 22.0.0`          |
| pnpm       | `>= 8.15.5 < 10.0.0` |
| PostgreSQL | `>= 16`              |
| Redis      | `>= 7`               |

## 快速上手

### 1. 准备开发环境

**PostgreSQL**

下载并安装 PostgreSQL，启动数据库服务，推荐使用 [Navicat Premium](https://www.navicat.com/) 作为数据库可视化管理工具。

**Redis**

下载并安装 Redis，启动 Redis 服务，推荐使用 [Redis Insight](https://redis.io/insight/) 作为 Redis 可视化管理工具。

**Postman**

推荐使用 [Postman](https://www.postman.com/) 进行接口调试。

### 2. 配置环境变量

项目采用多环境变量文件隔离，请按需修改：

- `.env`：公共环境变量
- `.env.development`：开发环境变量
- `.env.production`：生产环境变量

> ⚠️ **安全提示**：`.env.production` 中预置的变量值仅用于示例，正式使用前必须全部替换。

### 3. 安装依赖

```bash
pnpm install
```

### 4. 数据库迁移与种子数据

```bash
# 执行迁移并生成 Prisma Client
pnpm migrate:dev

# 初始化种子数据
pnpm db:seed:dev
```

### 5. 启动开发服务

```bash
pnpm dev
```

### 6. 访问服务

服务默认运行在 `http://localhost:3000/api`

### 7. 默认管理员账号

种子数据会自动创建超级管理员账号，可直接使用以下凭据登录：

| 字段     | 值             |
| -------- | -------------- |
| 用户名   | `admin`        |
| 初始密码 | `Admin@123456` |

## 常用命令

```bash
# ========== 开发与构建 ==========
pnpm dev                  # 启动开发服务
pnpm ts-check             # TypeScript 类型检查
pnpm build                # 类型检查 + 生产构建
pnpm build-only           # 仅生产构建
pnpm start                # 启动生产服务

# ========== 代码规范 ==========
pnpm format               # 格式化代码（Prisma + Prettier + ESLint + Markdownlint）

# ========== 数据库迁移 ==========
pnpm migrate:dev          # 开发环境迁移并生成 Client
pnpm migrate:deploy       # 生产环境迁移并生成 Client
pnpm migrate:reset        # 重置数据库（仅开发环境）

# ========== 种子数据 ==========
pnpm db:seed:dev          # 开发环境初始化种子数据
pnpm db:seed:deploy       # 生产环境初始化种子数据

# ========== 数据库可视化 ==========
pnpm studio               # 打开 Prisma Studio

# ========== 版本发布 ==========
pnpm release              # 一键版本升级 & Git 提交
```

## 参与贡献

欢迎提交 [Issue](https://github.com/dyb-dev/nest-server-template/issues) 和 Pull Request 参与贡献！

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源。
