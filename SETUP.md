# Aidian — webview 启用说明

Aidian 需要 Electron webview 功能，Obsidian 默认未开启，需要手动添加一次启动参数。

## Windows

1. 打开文件 `%APPDATA%\Obsidian\obsidian.json`（在资源管理器地址栏输入路径）
2. 找到或添加 `"additionalArgs"` 字段：

```json
{
  "additionalArgs": ["--enable-features=WebviewTag"]
}
```

3. 保存文件，重启 Obsidian

## macOS

1. 打开 `~/Library/Application Support/obsidian/obsidian.json`
2. 同上添加 `"additionalArgs": ["--enable-features=WebviewTag"]`
3. 保存，重启 Obsidian

## Linux

1. 打开 `~/.config/obsidian/obsidian.json`
2. 同上添加参数
3. 保存，重启 Obsidian

## 验证

重启后打开 Aidian 面板，若不再显示黄色警告条，说明 webview 已正常启用。
