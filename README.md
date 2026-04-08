# Aidian

> 在 Obsidian 侧边栏中直接与 AI 聊天 · Chat with AI assistants inside Obsidian

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Obsidian](https://img.shields.io/badge/Obsidian-Desktop-7c3aed)](https://obsidian.md)
[![Platform](https://img.shields.io/badge/Platform-macOS%20%7C%20Windows%20%7C%20Linux-lightgrey)](#)

---

## 中文

Aidian 是一个 Obsidian 桌面插件，将 ChatGPT、Gemini、豆包、DeepSeek、Claude 等 AI 聊天网站内嵌到侧边栏，无需切换窗口，边记笔记边与 AI 对话。

### 功能

- **多平台** — 内置 ChatGPT、Gemini、豆包、DeepSeek、Claude，可自由增删
- **多标签** — 同一 AI 可同时开启多个独立会话
- **登录持久化** — 基于 Electron Session，重启后自动恢复登录状态
- **拖拽排序** — 设置页可拖拽调整 AI 列表顺序
- **自定义 AI** — 填入名称和 URL 即可添加任意 AI 网站（Kimi、Grok 等）

### 安装

**手动安装**

1. 前往 [Releases](https://github.com/YOUR_USERNAME/obsidian-aidian/releases) 下载最新的 `main.js`、`manifest.json`、`styles.css`
2. 在你的 Vault 中创建 `.obsidian/plugins/aidian/` 目录
3. 将三个文件复制进去
4. Obsidian → 设置 → 第三方插件 → 刷新 → 启用 **Aidian**

**BRAT（自动更新）**

1. 安装社区插件 [BRAT](https://github.com/TfTHacker/obsidian42-brat)
2. BRAT 设置 → Add Beta plugin → 填入 `YOUR_USERNAME/obsidian-aidian`
3. 在第三方插件列表中启用 Aidian

### 使用

1. 点击左侧 ribbon 栏的 **Aidian 图标** 打开面板
2. 点击顶部 AI 按钮（如 `ChatGPT`）开启新标签
3. 在网页中正常登录，登录状态自动保存
4. 再次点击同一 AI 可开启第二个独立会话
5. 点击标签上的 **×** 关闭

### 设置

Obsidian 设置 → **Aidian**

| 选项 | 说明 |
|------|------|
| LLM 列表 | 查看、删除、拖拽排序 AI 列表 |
| + 添加自定义 LLM | 输入名称和 URL 添加新 AI |
| 最大同时标签数 | 默认 8，超出时提示关闭旧标签 |

### 系统要求

- Obsidian **桌面版**（macOS / Windows / Linux）
- 不支持移动端（iOS / Android）

---

## English

Aidian is an Obsidian desktop plugin that embeds AI chat websites — ChatGPT, Gemini, Doubao, DeepSeek, Claude, and more — directly into the sidebar. Stay in your notes and chat with AI without switching windows.

### Features

- **Multi-platform** — ChatGPT, Gemini, Doubao, DeepSeek, Claude built-in; fully customizable
- **Multi-tab** — Open multiple independent sessions for the same AI simultaneously
- **Persistent login** — Electron sessions survive Obsidian restarts; log in once, stay logged in
- **Drag to reorder** — Rearrange your AI list in settings by dragging
- **Custom AI** — Add any AI web service (Kimi, Grok, etc.) by name and URL

### Installation

**Manual**

1. Go to [Releases](https://github.com/YOUR_USERNAME/obsidian-aidian/releases) and download the latest `main.js`, `manifest.json`, and `styles.css`
2. Create `.obsidian/plugins/aidian/` in your Vault
3. Copy the three files into that folder
4. Obsidian → Settings → Community Plugins → Refresh → Enable **Aidian**

**BRAT (auto-updates)**

1. Install the community plugin [BRAT](https://github.com/TfTHacker/obsidian42-brat)
2. BRAT settings → Add Beta plugin → enter `YOUR_USERNAME/obsidian-aidian`
3. Enable Aidian in Community Plugins

### Usage

1. Click the **Aidian icon** in the left ribbon to open the panel
2. Click an AI button (e.g., `ChatGPT`) to open a new tab
3. Log in to the AI service — your session is saved automatically
4. Click the same AI again to open a second independent session
5. Click **×** on a tab to close it

### Settings

Obsidian Settings → **Aidian**

| Option | Description |
|--------|-------------|
| LLM List | View, delete, and drag-to-reorder AI services |
| + Add Custom LLM | Add any AI web service by name and URL |
| Max Simultaneous Tabs | Default 8; prompted to close tabs when limit is reached |

### Requirements

- Obsidian **desktop** (macOS / Windows / Linux)
- Mobile (iOS / Android) is not supported

---

## License

[MIT](LICENSE)
