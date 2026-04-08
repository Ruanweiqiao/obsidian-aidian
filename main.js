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

class TabManager {
  constructor(containerEl, maxTabs) {
    this.tabs = [];
    this.containerEl = containerEl;
    this.maxTabs = maxTabs;
    this.counter = {};
  }

  create(llm) {
    if (this.tabs.length >= this.maxTabs) {
      new Notice('请先关闭一个标签（已达最大标签数）');
      return null;
    }

    this.counter[llm.key] = (this.counter[llm.key] || 0) + 1;
    const count = this.counter[llm.key];
    const id = `tab-${llm.key}-${Date.now()}`;
    const label = count === 1 ? llm.name : `${llm.name}·${count}`;

    const webviewEl = document.createElement('webview');
    webviewEl.setAttribute('src', llm.url);
    webviewEl.setAttribute('partition', `persist:aidian-${llm.key}`);
    webviewEl.addClass('aidian-webview');
    webviewEl.style.display = 'none';

    this.containerEl.appendChild(webviewEl);

    const tab = { id, llmKey: llm.key, label, webviewEl, active: false, _errEl: null };
    this.tabs.push(tab);
    this.activate(id);

    // did-fail-load registered AFTER tab is created
    webviewEl.addEventListener('did-fail-load', (e) => {
      // -3 = ERR_ABORTED（正常导航取消，忽略）
      if (e.errorCode === -3) return;
      webviewEl.style.display = 'none';
      const errEl = this.containerEl.createDiv({ cls: 'aidian-error' });
      errEl.createEl('p', { text: `页面加载失败（错误码 ${e.errorCode}）` });
      const retryBtn = errEl.createEl('button', { text: '重试', cls: 'aidian-btn' });
      retryBtn.addEventListener('click', () => {
        errEl.remove();
        tab._errEl = null;
        webviewEl.style.display = 'flex';
        webviewEl.reload();
      });
      tab._errEl = errEl;
    });

    return tab;
  }

  activate(id) {
    this.tabs.forEach(t => {
      const isActive = t.id === id;
      t.active = isActive;
      t.webviewEl.style.display = isActive ? 'flex' : 'none';
      if (t._errEl) t._errEl.style.display = isActive ? 'block' : 'none';
    });
  }

  // Returns true if no tabs remain after closing
  close(id) {
    const idx = this.tabs.findIndex(t => t.id === id);
    if (idx === -1) return false;
    const tab = this.tabs[idx];
    tab.webviewEl.remove();
    if (tab._errEl) tab._errEl.remove();
    this.tabs.splice(idx, 1);

    if (this.tabs.length > 0) {
      const nextIdx = Math.min(idx, this.tabs.length - 1);
      this.activate(this.tabs[nextIdx].id);
    }
    return this.tabs.length === 0;
  }

  destroy() {
    this.tabs.forEach(t => {
      t.webviewEl.remove();
      if (t._errEl) t._errEl.remove();
    });
    this.tabs = [];
    this.counter = {};
  }
}

class AidianView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.tabManager = null;
    this.tabBarEl = null;
    this.emptyStateEl = null;
  }

  getViewType() { return VIEW_TYPE_AIDIAN; }
  getDisplayText() { return 'Aidian'; }
  getIcon() { return 'layout-grid'; }

  async onOpen() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.addClass('aidian-container');

    // webview 可用性检测
    const testWv = document.createElement('webview');
    const webviewAvailable = typeof testWv.getURL === 'function';

    if (!webviewAvailable) {
      const warning = containerEl.createDiv({ cls: 'aidian-warning' });
      warning.createEl('strong', { text: '⚠ 需要启用 webview 支持' });
      warning.createEl('p', {
        text: '请在 Obsidian 启动参数中添加 --enable-features=WebviewTag，重启后生效。详见设置页。'
      });
      return;
    }

    // LLM 快捷栏
    const quickBar = containerEl.createDiv({ cls: 'aidian-quick-bar' });
    this.renderQuickBar(quickBar);

    // 实例标签栏
    this.tabBarEl = containerEl.createDiv({ cls: 'aidian-tab-bar' });

    // webview 容器
    const webviewContainer = containerEl.createDiv({ cls: 'aidian-webview-container' });

    // 空状态提示
    this.emptyStateEl = webviewContainer.createDiv({ cls: 'aidian-empty-state' });
    this.emptyStateEl.setText('点击上方按钮开始与 AI 聊天');

    this.tabManager = new TabManager(webviewContainer, this.plugin.settings.maxTabs);
  }

  renderQuickBar(quickBar) {
    quickBar.empty();
    this.plugin.settings.llms.forEach(llm => {
      const btn = quickBar.createEl('button', { cls: 'aidian-llm-btn', text: llm.name });
      btn.addEventListener('click', () => {
        const tab = this.tabManager.create(llm);
        if (tab) {
          this.emptyStateEl.style.display = 'none';
          this.renderTabBar();
        }
      });
    });

    const addBtn = quickBar.createEl('button', {
      cls: 'aidian-llm-btn aidian-add-btn',
      text: '+'
    });
    addBtn.title = '在设置中添加 LLM';
    addBtn.addEventListener('click', () => {
      this.app.setting.open();
      this.app.setting.openTabById('aidian');
    });
  }

  renderTabBar() {
    if (!this.tabBarEl) return;
    this.tabBarEl.empty();
    const tabs = this.tabManager.tabs;

    if (tabs.length === 0) {
      this.emptyStateEl.style.display = 'flex';
      return;
    }

    tabs.forEach(tab => {
      const tabEl = this.tabBarEl.createDiv({
        cls: 'aidian-tab' + (tab.active ? ' aidian-tab-active' : '')
      });
      tabEl.createSpan({ text: tab.label });

      tabEl.addEventListener('click', (e) => {
        if (e.target.classList.contains('aidian-tab-close')) return;
        this.tabManager.activate(tab.id);
        this.renderTabBar();
      });

      const closeBtn = tabEl.createEl('span', { cls: 'aidian-tab-close', text: '×' });
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isEmpty = this.tabManager.close(tab.id);
        if (isEmpty) this.emptyStateEl.style.display = 'flex';
        this.renderTabBar();
      });
    });
  }

  async onClose() {
    if (this.tabManager) this.tabManager.destroy();
  }
}

class AidianSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl('h2', { text: 'Aidian 设置' });

    // LLM 列表
    containerEl.createEl('h3', { text: 'LLM 列表' });
    const llmList = containerEl.createDiv({ cls: 'aidian-settings-list' });
    this.renderLLMList(llmList);

    new Setting(containerEl)
      .addButton(btn => btn
        .setButtonText('+ 添加自定义 LLM')
        .onClick(() => this.showAddLLMForm(llmList)));

    // 最大标签数
    new Setting(containerEl)
      .setName('最大同时标签数')
      .setDesc('超过此数量时将提示关闭旧标签')
      .addText(text => text
        .setValue(String(this.plugin.settings.maxTabs))
        .onChange(async (val) => {
          const n = parseInt(val);
          if (!isNaN(n) && n > 0) {
            this.plugin.settings.maxTabs = n;
            await this.plugin.saveSettings();
          }
        }));

    // webview 配置说明
    containerEl.createEl('h3', { text: '⚠ webview 配置' });
    containerEl.createEl('p', {
      text: 'Aidian 使用 Electron webview，需要在 Obsidian 启动参数中启用。'
    });

    const platform = typeof process !== 'undefined' ? process.platform : 'win32';
    let pathHint;
    if (platform === 'win32') {
      pathHint = '文件：%APPDATA%\\Obsidian\\obsidian.json\n添加字段："additionalArgs": ["--enable-features=WebviewTag"]';
    } else if (platform === 'darwin') {
      pathHint = '文件：~/Library/Application Support/obsidian/obsidian.json\n添加字段："additionalArgs": ["--enable-features=WebviewTag"]';
    } else {
      pathHint = '文件：~/.config/obsidian/obsidian.json\n添加字段："additionalArgs": ["--enable-features=WebviewTag"]';
    }

    containerEl.createEl('pre', { text: pathHint, cls: 'aidian-code-block' });

    new Setting(containerEl)
      .addButton(btn => btn
        .setButtonText('复制配置说明')
        .onClick(() => {
          navigator.clipboard.writeText(pathHint);
          new Notice('已复制到剪贴板');
        }));
  }

  renderLLMList(container) {
    container.empty();
    let dragSrcIdx = null;

    this.plugin.settings.llms.forEach((llm, idx) => {
      const row = container.createDiv({ cls: 'aidian-llm-row' });
      row.setAttribute('draggable', 'true');
      row.dataset.idx = String(idx);

      const handle = row.createSpan({ cls: 'aidian-drag-handle', text: '☰' });
      row.createSpan({ text: llm.name, cls: 'aidian-llm-name' });
      row.createSpan({ text: llm.url, cls: 'aidian-llm-url' });

      const delBtn = row.createEl('button', { text: '🗑', cls: 'aidian-icon-btn' });
      delBtn.addEventListener('click', async () => {
        this.plugin.settings.llms.splice(idx, 1);
        await this.plugin.saveSettings();
        this.renderLLMList(container);
        this.plugin.refreshViews();
      });

      // 拖拽事件
      row.addEventListener('dragstart', (e) => {
        dragSrcIdx = idx;
        e.dataTransfer.effectAllowed = 'move';
        row.addClass('aidian-dragging');
      });
      row.addEventListener('dragend', () => {
        row.removeClass('aidian-dragging');
        container.querySelectorAll('.aidian-llm-row').forEach(r => r.removeClass('aidian-drag-over'));
      });
      row.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        container.querySelectorAll('.aidian-llm-row').forEach(r => r.removeClass('aidian-drag-over'));
        row.addClass('aidian-drag-over');
      });
      row.addEventListener('drop', async (e) => {
        e.preventDefault();
        const targetIdx = parseInt(row.dataset.idx);
        if (dragSrcIdx === null || dragSrcIdx === targetIdx) return;
        const llms = this.plugin.settings.llms;
        const [moved] = llms.splice(dragSrcIdx, 1);
        llms.splice(targetIdx, 0, moved);
        await this.plugin.saveSettings();
        this.renderLLMList(container);
        this.plugin.refreshViews();
      });
    });
  }

  showAddLLMForm(listContainer) {
    // 防止重复添加表单
    if (listContainer.querySelector('.aidian-add-form')) return;

    const form = listContainer.createDiv({ cls: 'aidian-add-form' });
    const nameInput = form.createEl('input', {
      placeholder: '名称（如 Kimi）',
      cls: 'aidian-input',
      type: 'text'
    });
    const urlInput = form.createEl('input', {
      placeholder: 'URL（如 https://kimi.moonshot.cn）',
      cls: 'aidian-input',
      type: 'text'
    });

    const btnRow = form.createDiv({ cls: 'aidian-form-btns' });
    const saveBtn = btnRow.createEl('button', { text: '添加', cls: 'aidian-btn mod-cta' });
    const cancelBtn = btnRow.createEl('button', { text: '取消', cls: 'aidian-btn' });

    saveBtn.addEventListener('click', async () => {
      const name = nameInput.value.trim();
      const url = urlInput.value.trim();

      if (!name) { new Notice('请输入 LLM 名称'); return; }
      try { new URL(url); } catch { new Notice('URL 格式不正确，请以 https:// 开头'); return; }

      const key = name.toLowerCase().replace(/[\s\/]+/g, '-');
      this.plugin.settings.llms.push({ key, name, url });
      await this.plugin.saveSettings();
      form.remove();
      this.renderLLMList(listContainer);
      this.plugin.refreshViews();
    });

    cancelBtn.addEventListener('click', () => form.remove());
    nameInput.focus();
  }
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
