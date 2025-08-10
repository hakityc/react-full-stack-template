# 🍽️ 美食应用

一个使用现代技术栈构建的全栈美食应用。

## 🛠️ 技术栈

### 客户端
- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **UI组件**: shadcn/ui
- **样式**: Tailwind CSS
- **路由**: React Router DOM
- **表单**: React Hook Form + Zod

### 服务端
- **框架**: Hono
- **数据库**: Prisma
- **验证**: Zod
- **包管理**: pnpm

## 🚀 快速开始

### 安装依赖
```bash
pnpm install:all
```

### 开发模式
```bash
pnpm dev
```

这将同时启动：
- 客户端: http://localhost:3000
- 服务端: http://localhost:3001

### 构建
```bash
pnpm build
```

## 📁 项目结构

```
food/
├── client/                 # React客户端
│   ├── src/
│   │   ├── components/     # UI组件
│   │   ├── lib/           # 工具函数
│   │   └── ...
│   └── ...
├── server/                 # Hono服务端
│   ├── src/
│   │   └── index.ts       # 服务端入口
│   ├── prisma/            # 数据库配置
│   └── ...
└── ...
```

## 🔧 开发

### 客户端开发
```bash
cd client
pnpm dev
```

### 服务端开发
```bash
cd server
pnpm dev
```

## 📝 API接口

- `GET /` - 服务状态
- `GET /api/health` - 健康检查
- `GET /api/foods` - 获取美食列表

## 🎨 自定义

### 添加新的shadcn/ui组件
```bash
cd client
pnpm dlx shadcn@latest add [component-name]
```

### 数据库操作
```bash
cd server
npx prisma studio    # 打开数据库管理界面
npx prisma migrate   # 数据库迁移
```

## 📄 许可证

MIT
