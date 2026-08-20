# 管理后台（Shadcn Admin 中文版）

基于 [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin) 的后台管理模板，界面文案已全部汉化，可直接作为 React 管理端起点。

![预览](./public/images/shadcn-admin.png)

当前为前端演示模板：表格、图表、用户/任务等数据来自本地 Mock，尚未对接业务 API。

## 功能

- 仪表盘（概览图表、最近成交）
- 任务管理（筛选、分页、导入、批量操作）
- 用户管理（增删改、邀请、角色）
- 应用集成列表
- 聊天界面示例
- 设置：个人资料、账户、外观、通知、显示
- 认证页：登录、双栏登录、注册、忘记密码、验证码
- 错误页：401 / 403 / 404 / 500 / 503
- 可选 Clerk 认证示例（`/clerk/*`）
- 主题（浅色 / 深色 / 跟随系统）、布局密度、侧边栏形态、LTR / RTL
- 命令面板搜索、响应式侧边栏

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | React 19 + TypeScript + Vite 8 |
| 路由 | TanStack Router（文件路由） |
| 请求 | TanStack Query + Axios |
| 表格 | TanStack Table |
| UI | shadcn/ui + Radix UI + Tailwind CSS 4 |
| 表单 | React Hook Form + Zod |
| 图表 | Recharts |
| 状态 | Zustand |
| 图标 | Lucide |
| 测试 | Vitest Browser + Playwright |

## 本地运行

需要 **Node.js 20.9+**（建议 20 LTS 或 22）。

```bash
git clone <你的仓库地址>
cd biz-manage-ui
npm install
npm run dev
```

浏览器打开终端提示的本地地址（默认 `http://localhost:5173`）。

可选：复制环境变量后再启动 Clerk 相关页面。

```bash
cp .env.example .env
```

```env
VITE_CLERK_PUBLISHABLE_KEY=
```

未填写 Clerk Key 时，访问 `/clerk` 会显示配置说明页，不影响其余功能。

## 常用命令

```bash
npm run dev          # 开发
npm run build        # 类型检查并打包
npm run preview      # 预览构建产物
npm run lint         # ESLint
npm run format       # Prettier
npm test             # 无头浏览器测试
npm run test:browser:install  # 安装 Playwright Chromium
```

首次跑测试需先执行 `npm run test:browser:install`。

## 目录结构

```text
src/
  assets/          图标与品牌资源
  components/      布局、表格、通用组件、shadcn UI
  context/         主题、字体、布局方向、搜索
  features/        按业务划分的页面（仪表盘、任务、用户等）
  hooks/           表格 URL 状态等钩子
  lib/             工具函数
  routes/          TanStack 文件路由
  stores/          Zustand
  styles/          全局样式
public/            静态资源
```

路由由 `src/routes` 自动生成到 `src/routeTree.gen.ts`，不要手改该文件。

主要路径：

| 路径 | 说明 |
| --- | --- |
| `/` | 仪表盘 |
| `/tasks` | 任务 |
| `/users` | 用户 |
| `/apps` | 应用 |
| `/chats` | 聊天 |
| `/settings` | 设置 |
| `/sign-in` | 登录 |
| `/sign-up` | 注册 |
| `/401` `/403` `/404` `/500` `/503` | 错误页 |
| `/clerk/sign-in` | Clerk 登录示例 |

## 后续接入业务时

1. 用真实登录替换 `src/features/auth` 与 `src/stores/auth-store.ts`。
2. 用 API 替换 `src/features/*/data` 中的 Mock / Faker 数据。
3. 在 `src/components/layout/data/sidebar-data.ts` 中改侧栏菜单。
4. 不使用 Clerk 时可删除 `src/routes/clerk` 以及依赖 `@clerk/react`。

## 致谢

界面与工程结构来自 [Shadcn Admin](https://github.com/satnaing/shadcn-admin)，组件基于 [shadcn/ui](https://ui.shadcn.com/)。

本仓库在此基础上完成中文界面适配。
