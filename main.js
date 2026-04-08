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

class AidianView extends ItemView {
  getViewType() { return VIEW_TYPE_AIDIAN; }
  getDisplayText() { return 'Aidian'; }
  getIcon() { return 'layout-grid'; }
  async onOpen() {}
  async onClose() {}
}

class AidianSettingTab extends PluginSettingTab {
  display() {}
}

class AidianPlugin extends Plugin {
  async onload() {
    await this.loadSettings();

    this.registerView(VIEW_TYPE_AIDIAN, (leaf) => new AidianView(leaf, this));

    this.addRibbonIcon('layout-grid', 'Aidian', () => this.activateView());

    this.addCommand({
      id: 'open-aidian',
      name: '打开 Aidian',
      callback: () => this.activateView(),
    });

    this.addSettingTab(new AidianSettingTab(this.app, this));
  }

  async onunload() {
    this.app.workspace.detachLeavesOfType(VIEW_TYPE_AIDIAN);
  }

  async loadSettings() {
    const saved = await this.loadData();
    this.settings = Object.assign({}, DEFAULT_SETTINGS, saved);
    if (!this.settings.llms || this.settings.llms.length === 0) {
      this.settings.llms = [...DEFAULT_LLMS];
    }
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  async activateView() {
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE_AIDIAN);
    if (existing.length > 0) {
      this.app.workspace.revealLeaf(existing[0]);
      return;
    }
    const leaf = this.app.workspace.getRightLeaf(false);
    await leaf.setViewState({ type: VIEW_TYPE_AIDIAN, active: true });
    this.app.workspace.revealLeaf(leaf);
  }

  refreshViews() {
    this.app.workspace.getLeavesOfType(VIEW_TYPE_AIDIAN).forEach(leaf => {
      if (leaf.view instanceof AidianView) {
        const qb = leaf.view.containerEl.querySelector('.aidian-quick-bar');
        if (qb) leaf.view.renderQuickBar(qb);
      }
    });
  }
}

module.exports = AidianPlugin;
