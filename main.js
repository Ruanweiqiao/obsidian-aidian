'use strict';

const { Plugin, ItemView, PluginSettingTab, Setting, Notice } = require('obsidian');

const VIEW_TYPE_AIDIAN = 'aidian-view';

const DEFAULT_LLMS = [
  { key: 'chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com' },
  { key: 'gemini', name: 'Gemini', url: 'https://gemini.google.com' },
  { key: 'doubao', name: '豆包', url: 'https://www.doubao.com' },
  { key: 'deepseek', name: 'DeepSeek', url: 'https://chat.deepseek.com' },
  { key: 'claude', name: 'Claude', url: 'https://claude.ai' },
];

const DEFAULT_SETTINGS = {
  llms: DEFAULT_LLMS,
  maxTabs: 8,
};

class AidianPlugin extends Plugin {
  async onload() {
    console.log('Aidian loaded');
  }
  async onunload() {
    console.log('Aidian unloaded');
  }
}

module.exports = AidianPlugin;
