# Product Discovery Platform - MVP 规格文档

## 1. 项目概述

### 项目名称
Product Discovery Platform (商品种草平台)

### 项目类型
AI驱动的商品推荐Web应用

### 核心功能摘要
用户通过自然语言描述需求，平台AI自动检索权威标准生成参数Schema，并以大白话解释关键参数，给出个性化商品推荐。

### 目标用户
- 普通消费者/新手用户
- 回访用户
- 专业用户/发烧友

---

## 2. UI/UX 规格

### 布局结构

#### 页面结构
- **首页**：单页面应用，包含搜索框Hero区域
- **结果页**：参数教育 + 商品推荐 + 筛选器
- **用户中心**：保存的查询历史和分享链接

#### 响应式断点
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### 视觉设计

#### 色彩系统
```css
--primary: #0EA5E9          /* 天空蓝 - 主色 */
--primary-dark: #0284C7    /* 深蓝 - 悬停态 */
--secondary: #F97316       /* 橙色 - 强调/CTA */
--secondary-dark: #EA580C /* 深橙 */
--background: #FAFAFA      /* 浅灰背景 */
--surface: #FFFFFF         /* 卡片表面 */
--text-primary: #18181B    /* 主文字 */
--text-secondary: #71717A /* 次要文字 */
--text-muted: #A1A1AA     /* 辅助文字 */
--border: #E4E4E7          /* 边框 */
--success: #22C55E         /* 成功 */
--warning: #EAB308         /* 警告 */
--error: #EF4444           /* 错误 */
```

#### 字体系统
- **标题字体**: "Plus Jakarta Sans", sans-serif (Google Fonts)
- **正文字体**: "Inter", system-ui, sans-serif
- **字号**:
  - h1: 2.5rem (40px), font-weight: 700
  - h2: 1.875rem (30px), font-weight: 600
  - h3: 1.25rem (20px), font-weight: 600
  - body: 1rem (16px), font-weight: 400
  - small: 0.875rem (14px)

#### 间距系统
- base unit: 4px
- spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96

#### 视觉效果
- Card shadow: `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)`
- Hover shadow: `0 10px 15px -3px rgba(0,0,0,0.1)`
- Border radius: 8px (cards), 12px (buttons), 24px (pills)
- Transitions: 200ms ease-out

### 组件设计

#### 1. 搜索框 (Hero Search)
- 大型输入框，居中显示
- placeholder: "描述你的需求，如：15平米婴儿房用静音空气净化器"
- 右侧搜索按钮 (橙色)
- 键盘快捷键: Enter 提交
- 状态: default, focus (蓝色边框), loading

#### 2. 参数卡片 (Parameter Card)
- 白色卡片，左侧参数名，右侧数值
- 大白话解释以tooltip形式展示
- 悬停时轻微上浮 + 阴影增强

#### 3. 推荐商品卡 (Product Card)
- 商品图片(占位)
- 商品名称 + 关键参数表
- 推荐理由(大白话)
- 悬停效果: 边框变蓝

#### 4. 筛选器 (Filter Panel)
- 滑动条 (范围选择)
- 下拉选择
- 复选框组
- "重置" 和 "应用" 按钮

#### 5. 加载状态
- 骨架屏 (skeleton) 动画
- 进度文字: "正在查找行业标准...", "AI分析中..."

#### 6. 导航栏
- Logo 左侧
- 登录/用户头像 右侧
- 固定顶部，白色背景

---

## 3. 功能规格

### 3.1 核心功能

#### F1: 自然语言查询
- 用户输入自然语言需求
- 后端解析提取关键信息（品类、场景、偏好）
- 触发Schema缓存检测

#### F2: Schema缓存系统
- MySQL存储参数Schema
- 缓存键: category_slug + region_code
- 缓存状态: active, stale, draft
- 90天有效期，后台自动刷新

#### F3: AI Schema生成
- 缓存未命中时触发
- 使用模拟AI响应(因无真实API)
- 生成结构化参数: name, label, unit, range, explanation
- 存入数据库并返回

#### F4: 参数大白话教育
- 选择3-5个核心参数
- 用通俗语言解释含义
- 给出推荐范围

#### F5: 商品推荐
- 基于参数需求返回1-3个推荐
- 包含参数对照表
- 附带推荐理由

#### F6: 结构化筛选
- 根据Schema动态生成筛选器
- 支持范围选择、枚举选择
- 实时刷新推荐结果

#### F7: 保存与分享
- 登录用户可保存查询
- 生成唯一分享链接
- 可查看历史记录

### 3.2 数据模型

#### User (用户)
```
id: String (cuid)
email: String (unique)
name: String
image: String?
createdAt: DateTime
updatedAt: DateTime
```

#### CategorySchema (品类Schema)
```
id: String (cuid)
categorySlug: String (index)
categoryName: String
regionCode: String (default: "CN")
versionNumber: Int
status: Enum (active, stale, draft)
createdAt: DateTime
updatedAt: DateTime
lastValidatedAt: DateTime
```

#### SchemaParameter (参数定义)
```
id: String (cuid)
schemaId: String (FK)
parameterName: String
parameterLabel: String
unit: String?
standardReference: String?
recommendedRange: String?
plainLanguageExplanation: String
sourceUrl: String?
confidenceScore: Float
sourceTier: Int (1 or 2)
sortOrder: Int
```

#### UserQuery (用户查询)
```
id: String (cuid)
userId: String? (FK, nullable for guest)
queryText: String
categorySlug: String
regionCode: String
filterParams: Json?
createdAt: DateTime
```

#### SavedQuery (保存的查询)
```
id: String (cuid)
userId: String (FK)
queryId: String (FK)
title: String?
shareToken: String (unique)
createdAt: DateTime
```

### 3.3 API 设计

#### GET /api/schema/:category
- 查询品类Schema缓存
- 返回参数定义列表

#### POST /api/query
- 提交自然语言查询
- 返回Schema + 推荐

#### POST /api/query/filter
- 提交筛选参数
- 返回筛选后的推荐

#### GET /api/user/queries
- 获取用户历史查询

#### POST /api/query/save
- 保存当前查询

#### GET /api/share/:token
- 通过分享链接查看

---

## 4. 技术架构

### 前端
- Next.js 15 (App Router)
- React 19
- Tailwind CSS v4
- Lucide React (图标)

### 后端
- Next.js API Routes
- Prisma ORM
- NextAuth.js v5

### 数据库
- MySQL (10.60.135.88:3306)
- 表: User, CategorySchema, SchemaParameter, UserQuery, SavedQuery

### 队列
- Redis + BullMQ
- 用于Schema后台刷新、任务调度

### 环境变量
```
DATABASE_URL=mysql://root:root123@10.60.135.88:3306/bacao
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
REDIS_URL=redis://localhost:6379
```

---

## 5. 验收标准

### 页面加载
- [ ] 首页在2秒内加载完成
- [ ] 响应式布局在各断点正常工作

### 搜索功能
- [ ] 输入查询后显示加载状态
- [ ] 返回参数教育和推荐结果

### Schema系统
- [ ] 首次查询会创建Schema缓存
- [ ] 再次查询相同品类秒级响应

### 筛选功能
- [ ] 筛选器根据Schema动态生成
- [ ] 筛选后推荐结果实时更新

### 认证功能
- [ ] 用户可以注册/登录
- [ ] 登录后可保存查询

### 保存分享
- [ ] 可生成分享链接
- [ ] 分享链接可查看内容
