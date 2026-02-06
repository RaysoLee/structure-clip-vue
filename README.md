# Feature Modular App

一个基于 Vue 3 + TypeScript + Vite 的功能模块化应用，使用 Manifest 配置和构建时裁剪实现。

## 特性

✨ **Manifest 配置系统** - 声明式模块管理，零 if 语句
🎯 **构建时裁剪** - 未购买的功能代码完全不进入产物
📦 **按客户构建** - 为不同客户生成优化的产物
🔒 **类型安全** - 完整的 TypeScript 支持
⚡ **性能优化** - 最小化包体积，快速加载

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
# 使用默认特性开发（仅 analytics）
npm run dev

# 为特定客户开发
CUSTOMER_ID=customer_001 npm run dev
CUSTOMER_ID=customer_002 npm run dev
CUSTOMER_ID=customer_003 npm run dev
```

### 构建

```bash
# 为特定客户构建
CUSTOMER_ID=customer_001 npm run build
CUSTOMER_ID=customer_002 npm run build
CUSTOMER_ID=customer_003 npm run build
```

## 项目结构

```
src/
├── context/
│   └── features.ts              # 特性上下文，提供 ENABLED_FEATURES
├── modules/
│   ├── manifest.ts              # Manifest 配置（零 if 语句）
│   ├── analytics/               # 分析模块
│   │   ├── views/Index.vue
│   │   └── routes.ts
│   ├── crm/                     # CRM 模块
│   │   ├── views/Index.vue
│   │   └── routes.ts
│   └── reporting/               # 报表模块
│       ├── views/Index.vue
│       └── routes.ts
├── router/
│   └── index.ts                 # 动态路由配置
├── views/                       # 基础页面
│   ├── Home.vue
│   ├── Dashboard.vue
│   └── NotFound.vue
├── App.vue
└── main.ts
```

## 配置说明

### features.config.json

```json
{
  "customers": {
    "customer_001": {
      "name": "Enterprise Client",
      "features": ["analytics", "crm", "reporting"]
    },
    "customer_002": {
      "name": "Basic Client",
      "features": ["analytics"]
    },
    "customer_003": {
      "name": "Pro Client",
      "features": ["analytics", "crm"]
    }
  },
  "default": ["analytics"]
}
```

## 验证方式

### 1. 开发模式验证

```bash
# 启动开发服务器（默认 analytics 功能）
npm run dev
```

访问 `http://localhost:5173`，应该看到：
- ✅ 导航栏显示：Home、Dashboard、Analytics
- ✅ 点击 Analytics 显示分析模块内容
- ✅ 页脚显示：Customer: default | Features: analytics

### 2. 特定客户验证

```bash
# 为 customer_001 启动（包含 analytics, crm, reporting）
CUSTOMER_ID=customer_001 npm run dev
```

访问 `http://localhost:5173`，应该看到：
- ✅ 导航栏显示：Home、Dashboard、Analytics、CRM、Reporting
- ✅ 所有三个模块都可以访问
- ✅ 页脚显示：Customer: customer_001 | Features: analytics, crm, reporting

```bash
# 为 customer_002 启动（仅 analytics）
CUSTOMER_ID=customer_002 npm run dev
```

访问 `http://localhost:5173`，应该看到：
- ✅ 导航栏显示：Home、Dashboard、Analytics（无 CRM 和 Reporting）
- ✅ 只有 Analytics 模块可以访问
- ✅ 页脚显示：Customer: customer_002 | Features: analytics

### 3. 构建验证

```bash
# 为 customer_001 构建
CUSTOMER_ID=customer_001 npm run build
# 输出: dist/customer_001/

# 为 customer_002 构建
CUSTOMER_ID=customer_002 npm run build
# 输出: dist/customer_002/
```

检查构建产物：
- ✅ `dist/customer_001/` 包含所有三个模块的代码
- ✅ `dist/customer_002/` 仅包含 analytics 模块的代码
- ✅ customer_002 的产物体积明显小于 customer_001

### 4. 功能验证

#### Home 页面
- 显示已启用的功能列表
- 说明构建时裁剪的工作原理

#### Dashboard 页面
- 显示客户 ID
- 显示已启用的功能
- 显示构建时间和功能数量

#### Analytics 模块
- 显示分析数据卡片
- 显示客户 ID 和功能状态

#### CRM 模块（customer_001/003）
- 显示联系人列表
- 显示客户 ID 和功能状态

#### Reporting 模块（customer_001）
- 显示报表列表
- 显示客户 ID 和功能状态

## 核心文件说明

| 文件 | 说明 |
|------|------|
| `src/context/features.ts` | 特性上下文，提供 ENABLED_FEATURES 和 CUSTOMER_ID |
| `src/modules/manifest.ts` | Manifest 配置，定义所有模块，零 if 语句 |
| `src/router/index.ts` | 动态路由生成，根据启用特性加载模块 |
| `vite.config.ts` | Vite 配置，支持客户特性注入 |
| `features.config.json` | 客户特性配置文件 |

## 工作原理

1. **Manifest 配置** - 在 `src/modules/manifest.ts` 中定义所有可用模块
2. **特性注入** - Vite 在构建时注入 `__ENABLED_FEATURES__`
3. **路由生成** - 根据启用的特性动态生成路由
4. **Tree-shaking** - 未使用的模块代码被完全移除

## 添加新模块

1. 在 `src/modules/` 下创建新模块目录
2. 实现 `routes.ts` 和 `views/Index.vue`
3. 在 `src/modules/manifest.ts` 中注册模块
4. 在 `features.config.json` 中配置客户特性

## 性能指标

- **包体积** - 仅包含已购买功能的代码
- **加载速度** - 最小化初始包，快速首屏
- **运行时** - 零运行时开销，所有决策在构建时完成

## 许可证

MIT
