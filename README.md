# NVC 高情商嘴替 — AI 沟通助手

> 基于《非暴力沟通》(NVC) 内核的 AI 场景化沟通助手。输入你的真实沟通困境，AI 会帮你读懂对方、避开雷区、生成可以直接复制发送的话术。

![技术栈](https://img.shields.io/badge/前端-React%20%2B%20Vite%20%2B%20TypeScript-blue?logo=react)
![后端](https://img.shields.io/badge/后端-FastAPI-green?logo=fastapi)
![AI](https://img.shields.io/badge/AI-DeepSeek-purple)
![设计](https://img.shields.io/badge/UI-shadcn%2Fui%20%2B%20Tailwind_CSS-cyan)

---

## ✨ 功能亮点

### 🎯 四模块 AI 分析

输入"场景描述 + 核心诉求"后，AI 会一次性生成四个维度的分析：

| 模块 | 功能 | 说明 |
|------|------|------|
| 🔍 **情感雷达** | 读懂双方真实需求 | 分析对方未被满足的需求 + 你自己真正的痛点 |
| 💣 **避坑指南** | 反面教材警示 | 展示"情绪宣泄版"和"传统NVC版"两种常见翻车话术 |
| ✨ **高语境人话版** | 生成可直接使用的话术 | 两个风格迥异的选项：温柔共情向 / 直接化解向 |
| 💡 **辅助动作 Tips** | 沟通锦囊 | 1-2 条神态、肢体或时机建议（如"递杯水""先发个表情包垫底"） |

### 🎨 个人风格档案

- 首次使用引导建立个人说话风格（6 种预设标签 + 自由描述）
- 所有 AI 生成内容严格对齐你的风格，听起来像你本人在说
- 风格偏好存储在浏览器 LocalStorage，随时可修改

### 🔄 7 种微调话术

对生成结果不满意？一键微调，快速迭代：

| 分组 | 选项 | 效果 |
|------|------|------|
| 🎭 语气调整 | 🔥 态度再硬气一点 | 更坚定，直接表达底线 |
| | ☁️ 语气再委婉一点 | 更温和，感受性表达 |
| | 🎭 加点幽默感 | 自嘲/笑意化解紧张 |
| | 🤝 更有同理心 | 充分共情对方感受 |
| ✂️ 长度调整 | ✂️ 精简成一句话 | 压缩到一句话 |
| | 📝 展开说得更详细 | 补充背景和感受 |
| 🔄 换个角度 | 🔄 换个切入角度 | 换开场方式，打破僵局 |

### 📋 一键复制

- 话术气泡右上角"复制"按钮
- 复制时自动清理 AI 旁白注释和引号标记，只保留纯净话术

### 📱 移动端优先

- Mobile First 响应式设计，手机上体验流畅
- 流式输出 + 自动滚动，生成过程实时可见

---

## 🏗 技术架构

```
NVC/
├── frontend/                  # 前端 — React SPA
│   ├── src/
│   │   ├── components/        # 业务组件
│   │   │   ├── EmotionRadar.tsx    # 情感雷达
│   │   │   ├── PitfallGuide.tsx    # 避坑指南
│   │   │   ├── TalkScript.tsx      # 高语境人话版（含复制清理）
│   │   │   ├── ActionTips.tsx      # 辅助动作 Tips
│   │   │   ├── QuickTweak.tsx      # 微调话术（7 选项分组）
│   │   │   ├── StyleProfile.tsx    # 个人风格档案
│   │   │   ├── InputArea.tsx       # 核心输入区
│   │   │   ├── ResultDisplay.tsx   # 结果展示容器
│   │   │   ├── MarkdownRenderer.tsx # Markdown 渲染
│   │   │   └── ui/                 # shadcn/ui 基础组件
│   │   ├── hooks/
│   │   │   ├── useGenerate.ts      # 生成/微调状态管理（SSE 流式）
│   │   │   └── useStyleProfile.ts  # 风格档案持久化
│   │   ├── lib/
│   │   │   ├── api.ts              # 后端 API 调用（SSE 流读取）
│   │   │   ├── promptParser.ts     # AI 输出解析器（容错分块）
│   │   │   └── utils.ts            # 工具函数
│   │   └── types/
│   │       └── index.ts            # TypeScript 类型 + 常量
│   ├── package.json
│   ├── vite.config.ts             # Vite 配置（API 代理到后端）
│   └── tailwind.config.js
│
├── backend/                   # 后端 — FastAPI
│   ├── main.py                     # FastAPI 入口 + CORS
│   ├── config.py                   # 环境变量读取（.env）
│   ├── routers/
│   │   └── generate.py             # /api/generate + /api/tweak
│   ├── prompts/
│   │   └── system_prompt.py        # System Prompt 模板
│   ├── schemas/
│   │   └── request.py              # Pydantic 请求模型
│   ├── services/
│   │   └── ai_service.py           # DeepSeek 流式调用封装
│   └── requirements.txt
│
└── README.md
```

### 核心技术选型

| 层级 | 技术 | 说明 |
|------|------|------|
| 前端框架 | React 19 + TypeScript | 类型安全 + 最新并发特性 |
| 构建工具 | Vite 7 | 极速 HMR 热更新 |
| UI 框架 | shadcn/ui + Tailwind CSS 3 | 可定制的组件库 + 原子化样式 |
| 后端框架 | FastAPI | 自动 OpenAPI 文档 + 异步支持 |
| AI 推理 | DeepSeek Chat API | 流式 SSE 输出，temperature=0.6 |
| HTTP 客户端 | httpx (async) | 后端异步调用 DeepSeek |
| 实时通信 | SSE (Server-Sent Events) | 前端逐 chunk 解析 + 增量合并渲染 |

### 关键设计决策

- **增量合并渲染**：流式输出期间，每次解析后通过 `mergeParsed()` 与旧结果对比，只更新更长/更新的字段，防止内容闪烁或丢失
- **容错 Markdown 解析**：`splitByBoldHeaders()` 按 `**粗体**` 边界分块 + 模糊关键词匹配，不依赖精确字符串匹配，兼容 DeepSeek 输出格式的不稳定性
- **微调只重写话术**：`/api/tweak` 接口仅重新生成"高语境人话版"，情感雷达和避坑指南保持不变，节省 token + 降低延迟

---

## 🚀 快速开始

### 环境要求

- **Node.js** >= 18
- **Python** >= 3.10
- **DeepSeek API Key** — 在 [DeepSeek 开放平台](https://platform.deepseek.com/) 获取

### 1. 克隆项目

```bash
git clone https://github.com/你的用户名/NVC.git
cd NVC
```

### 2. 配置后端

```bash
cd backend

# 创建虚拟环境（推荐）
python -m venv venv

# Windows 激活
venv\Scripts\activate

# macOS / Linux 激活
source venv/bin/activate

# 安装依赖
pip install -r requirements.txt

# 创建 .env 文件
cp .env.example .env
```

编辑 `backend/.env`，填入你的 API 配置：

```env
DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-chat
```

启动后端服务：

```bash
uvicorn main:app --reload --port 8000
```

### 3. 启动前端

```bash
cd frontend
npm install
npm run dev
```

浏览器打开 **http://localhost:5173** 即可使用。

---

## 🔌 API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/api/health` | 健康检查 |
| `POST` | `/api/generate` | 首次生成（SSE 流式返回） |
| `POST` | `/api/tweak` | 微调话术（SSE 流式返回） |

### POST /api/generate

请求体：
```json
{
  "scenario": "女朋友说我不关心她，但我最近天天加班",
  "request_text": "想表达我其实很在乎她，但不知道怎么说",
  "user_style": "直来直去，不爱绕弯子"
}
```

响应：SSE 流，每个 `data:` 事件包含一段 AI 生成的文本片段。

### POST /api/tweak

请求体：
```json
{
  "previous_output": "上一次完整的 AI 输出文本...",
  "tweak_instruction": "语气更加坚定有力...",
  "user_style": "直来直去，不爱绕弯子"
}
```

响应：同上，SSE 流式返回。

---

## 📄 .env 配置说明

| 变量 | 必填 | 默认值 | 说明 |
|------|------|--------|------|
| `DEEPSEEK_API_KEY` | ✅ | — | DeepSeek API 密钥 |
| `DEEPSEEK_BASE_URL` | ❌ | `https://api.deepseek.com` | API 基础地址（可改为兼容接口） |
| `DEEPSEEK_MODEL` | ❌ | `deepseek-chat` | 模型名称 |

---

## 🛠 开发指南

### 前端开发

```bash
cd frontend
npm run dev       # 启动开发服务器 (localhost:5173)
npm run build     # 构建生产版本
npm run preview   # 预览生产构建
npm run lint      # ESLint 检查
```

### 后端开发

```bash
cd backend
uvicorn main:app --reload --port 8000   # 热重载模式
```

API 文档自动生成在 `http://localhost:8000/docs`（Swagger UI）。

---

## 📂 .gitignore

项目已配置 `.gitignore`，自动忽略以下内容：

- `node_modules/` — 前端依赖
- `dist/` — 前端构建产物
- `.env` / `.env.local` — 环境变量（含 API Key）
- `__pycache__/` / `*.pyc` — Python 缓存
- `.vscode/` / `.idea/` — IDE 配置

**⚠️ 请确保 `.env` 文件不会被提交到 GitHub！**

---

## 📜 License

MIT

---

## 🙏 致谢

- [非暴力沟通 (NVC)](https://www.cnv.org/) — 马歇尔·卢森堡 (Marshall B. Rosenberg)
- [DeepSeek](https://www.deepseek.com/) — AI 推理引擎
- [FastAPI](https://fastapi.tiangolo.com/) — Python Web 框架
- [shadcn/ui](https://ui.shadcn.com/) — UI 组件库
- [Vite](https://vite.dev/) — 前端构建工具
