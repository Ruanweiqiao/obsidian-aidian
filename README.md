# Aidian

**在 Obsidian 侧边栏中直接与 AI 聊天** | **Chat with AI assistants directly inside Obsidian**

---

## 中文

### 简介

Aidian 是一个 Obsidian 桌面插件，将主流 AI 聊天网站（ChatGPT、Gemini、豆包、DeepSeek、Claude 等）内嵌到 Obsidian 侧边栏中，让你无需切换窗口，在记笔记的同时直接与 AI 对话。

### 功能特性

- **多平台支持** — 内置 ChatGPT、Gemini、豆包、DeepSeek、Claude，可自由增删
- **多标签页** — 同一 AI 可同时开启多个独立会话标签
- **登录状态持久化** — 使用 Electron 独立 Session，重启 Obsidian 后登录状态自动恢复
- **可配置列表** — 在设置页增删 AI，支持拖拽排序
- **自定义 AI** — 添加任意网页版 AI（如 Kimi、Grok 等），只需填入名称和 URL

### 截图

> *(放置你的截图)*

### 安装方法

#### 方法一：手动安装（推荐）

1. 前往 [Releases](../../releases) 页面，下载最新版本的 `main.js`、`manifest.json`、`styles.css`
2. 在你的 Obsidian Vault 中，进入 `.obsidian/plugins/` 目录，新建文件夹 `aidian`
3. 将三个文件复制到 `.obsidian/plugins/aidian/` 中
4. 打开 Obsidian → 设置 → 第三方插件 → 刷新列表 → 启用 **Aidian**

#### 方法二：BRAT（自动更新）

1. 安装社区插件 [BRAT](https://github.com/TfTHacker/obsidian42-brat)
2. 在 BRAT 设置中点击「Add Beta plugin」
3. 填入本仓库地址
4. 在第三方插件列表中启用 Aidian

### 使用方法

1. 点击左侧 ribbon 栏的 **Aidian 图标**，打开侧边栏面板
2. 点击顶部的 AI 名称按钮（如 ChatGPT）即可开启一个新标签
3. 在网页中正常登录账号，登录状态会自动保存
4. 再次点击同一 AI 按钮可开启第二个独立会话标签
5. 点击标签上的 **×** 关闭该标签

### 设置

打开 Obsidian 设置 → **Aidian**：

| 设置项 | 说明 |
|--------|------|
| LLM 列表 | 查看、删除、拖拽排序已配置的 AI |
| + 添加自定义 LLM | 输入名称和 URL 添加任意 AI 网页 |
| 最大同时标签数 | 默认 8，超出时会提示关闭旧标签 |

### 系统要求

- Obsidian **桌面版**（macOS / Windows / Linux）
- 不支持移动端（iOS / Android）

---

## English

### Introduction

Aidian is an Obsidian desktop plugin that embeds popular AI chat websites (ChatGPT, Gemini, Doubao, DeepSeek, Claude, and more) directly into the Obsidian sidebar. No more switching windows — chat with AI while taking notes.

### Features

- **Multi-platform** — Built-in support for ChatGPT, Gemini, Doubao, DeepSeek, and Claude; fully customizable
- **Multi-tab sessions** — Open multiple independent sessions for the same AI simultaneously
- **Persistent login** — Electron sessions persist across Obsidian restarts; log in once, stay logged in
- **Configurable list** — Add, remove, and drag-to-reorder AI services in settings
- **Custom AI** — Add any web-based AI (Kimi, Grok, etc.) by providing a name and URL

### Screenshots

> *(Add your screenshots here)*

### Installation

#### Option 1: Manual Installation (Recommended)

1. Go to the [Releases](../../releases) page and download the latest `main.js`, `manifest.json`, and `styles.css`
2. In your Obsidian Vault, navigate to `.obsidian/plugins/` and create a new folder named `aidian`
3. Copy the three files into `.obsidian/plugins/aidian/`
4. Open Obsidian → Settings → Community Plugins → Refresh → Enable **Aidian**

#### Option 2: BRAT (Auto-updates)

1. Install the community plugin [BRAT](https://github.com/TfTHacker/obsidian42-brat)
2. In BRAT settings, click "Add Beta plugin"
3. Enter this repository's URL
4. Enable Aidian in the Community Plugins list

### Usage

1. Click the **Aidian icon** in the left ribbon to open the sidebar panel
2. Click an AI button (e.g., ChatGPT) in the top bar to open a new tab
3. Log in to the AI service normally — your session is saved automatically
4. Click the same AI button again to open a second independent session
5. Click **×** on a tab to close it

### Settings

Open Obsidian Settings → **Aidian**:

| Setting | Description |
|---------|-------------|
| LLM List | View, delete, and drag-to-reorder configured AI services |
| + Add Custom LLM | Add any AI web service by name and URL |
| Max Simultaneous Tabs | Default 8; you'll be prompted to close tabs when the limit is reached |

### Requirements

- Obsidian **desktop** (macOS / Windows / Linux)
- Mobile (iOS / Android) is not supported

---

## License

MIT
