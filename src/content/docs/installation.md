---
title: 下载与安装
description: 选择匹配架构的 Windows 安装程序，安全升级、修复或迁移设置。
section: 开始使用
order: 2
source: https://github.com/At-PetAdmin/At-Pet/releases/tag/v2.0.1
---

## 选择你的版本

[GitHub Releases](https://github.com/At-PetAdmin/At-Pet/releases/latest) 提供最新发布包。2.0.1 正式版提供以下按用户安装的 Windows 安装程序：

| 电脑类型 | 文件 |
| --- | --- |
| Intel / AMD Windows x64 | `At-Pet-windows-amd64-Setup.exe` |
| Windows on ARM | `At-Pet-windows-arm64-Setup.exe` |

在 Windows 设置 → 系统 → 系统信息查看系统类型。At-Pet 兼容 Windows 10 / 11；Windows 10 目前仅在最终版本 22H2 上进行了测试，其他 Windows 10 版本尚未验证。macOS 尚无正式包。仅提供便携 ZIP 的历史版本（如 v2.0.0）请按对应发布说明使用，不要与安装版混放同一目录。

## 安装并启动

1. 下载匹配架构的安装程序，核对发布说明中的 SHA-256 校验值。
2. 双击运行，默认安装到当前账户（`%LOCALAPPDATA%\Programs\At-Pet`），也可以选择自己有写入权限的目录。2.0 不依赖 Qt 运行时，也无需另外安装软件。
3. 从开始菜单打开 **At-Pet**。
4. 使用桌宠右键菜单或系统托盘打开设置，在 **Agent** 页按需配置接入。

Windows 可能不信任项目的自签名证书，下载或启动时可能出现警告。先确认来自官方发布页并核对 SHA-256；不要关闭系统安全保护。

## 升级、修复与卸载

升级时，从系统托盘退出旧版，再双击新版安装程序。安装程序会沿用原目录，保留设置和桌宠。再次运行同一版本的安装程序可修复缺失的程序文件。

安装版不会接管旧的解压目录。从 **v2.0.0 ZIP 版**升级时，请将安装版安装到独立目录，之后从开始菜单启动 At-Pet。若从 1.x 或早期 V2 测试版迁移，升级前先备份下面的配置目录与自定义素材；1.x 的 Qt 偏好不保证全部迁移，请逐项核对桌宠、偏好和 Agent。

| 内容 | 位置 |
| --- | --- |
| 默认程序目录（安装版） | `%LOCALAPPDATA%\Programs\At-Pet` |
| 设置、导入的桌宠、语录、崩溃日志 | `%APPDATA%\Ni-ShuWu\At-Pet` |
| 密钥与桥接程序 | `%LOCALAPPDATA%\Ni-ShuWu\At-Pet` |
| 用户文件夹含空格时的桥接程序 | `C:\ProgramData\At-Pet-<你的用户 SID>` |

新版桥接不再需要 Node.js 来执行普通 hook。更新后请在 **Agent** 页检查连接并重启对应 Agent：

- **Codex**：如果此前已接入，请重新连接一次，重启 Codex 后在 `/hooks` 中确认已启用 `Interrupt`。拒绝单次工具请求不会触发任务取消语录。
- **OpenCode / MiMo Code**：重新连接以更新插件。端口变化时也需要重新连接。

卸载时前往 Windows **设置 → 应用 → 已安装的应用 → At-Pet**。默认保留设置、导入的桌宠和语录；取消勾选并确认后会删除这些数据（包括与其他客户端共用的桌宠）。卸载不会改动 Agent 配置、插件、桥接副本、API 密钥和诊断日志；如不再使用，请按 [Agent 接入](../agents/) 先断开连接。

## 校验下载

```powershell
Get-FileHash .\At-Pet-windows-amd64-Setup.exe -Algorithm SHA256
```

Windows ARM64 将文件名替换为 `At-Pet-windows-arm64-Setup.exe`，并与同一版本发布说明中的 SHA-256 比较。如果发布工作流同时提供构建证明，可用 GitHub CLI 验证：

```bash
gh attestation verify At-Pet-windows-amd64-Setup.exe --repo At-PetAdmin/At-Pet
```

## 获取测试版

每个 Pull Request 的 **Build** 都会在全新的 x64 和 ARM64 Windows 环境中验证安装、升级、修复和卸载。在对应运行记录的 **Summary** 中可下载 `At-Pet-windows-amd64-Setup.exe` 或 `At-Pet-windows-arm64-Setup.exe` 及 SHA-256（保留 14 天）。测试构建未经签名，仅供测试。遇到问题参见 [常见问题](../faq/)；从源码构建参见 [构建与贡献](../development/)。
