---
title: 下载与安装
description: 选择匹配架构的 Windows 发布包，安全迁移设置。
section: 开始使用
order: 2
source: https://github.com/At-PetAdmin/At-Pet/blob/v2.0.0/docs/releases/v2.0.0.md
---

## 选择你的版本

[GitHub Releases](https://github.com/At-PetAdmin/At-Pet/releases/latest) 提供最新发布包。2.0.0 正式版提供以下便携 ZIP：

| 电脑类型 | 文件 |
| --- | --- |
| Intel / AMD Windows x64 | At-Pet-windows-amd64.zip |
| Windows on ARM | At-Pet-windows-arm64.zip |

在 Windows 设置 → 系统 → 系统信息查看系统类型。At-Pet 兼容 Windows 10 / 11；Windows 10 目前仅测试了最终版本 22H2，其他 Windows 10 版本尚未验证。macOS 尚无正式包。如果未来发行版提供安装程序，请以该版本的发布说明为准，不要把安装程序与便携包混用。

## 解压并启动

1. 下载匹配架构的发布包，核对同名 `.sha256`。
2. 完整解压到空文件夹，保留所有文件。
3. 运行 `AtPet.exe`。2.0 不再依赖 Qt 运行时，也无需另外安装软件。
4. 使用桌宠右键菜单或系统托盘打开设置，在 Agent 页按需配置接入。

发布包未使用 Windows 信任的发布者签名时可能出现警告。不要仅凭警告判断来源，先确认官方下载和校验值；不要关闭系统安全保护。

## 从 1.x 或 V2 测试版升级

退出旧版，备份下面的配置目录和自定义桌宠的原始素材。建议新包解压到空文件夹，不覆盖旧运行库。新版首次启动会尝试沿用 V2 测试版设置和桌宠并保留旧文件；1.x 的 Qt 偏好不保证全部迁移，逐项核对桌宠、偏好和 Agent。

| 内容 | 位置 |
| --- | --- |
| 设置、桌宠、语录、日志 | `%APPDATA%\Ni-ShuWu\At-Pet` |
| 密钥与桥接程序 | `%LOCALAPPDATA%\Ni-ShuWu\At-Pet` |

新版桥接不再需要 Node.js 来执行普通 hook。更新后在 Agent 页检查连接并重启对应 Agent；Codex 还需在 `/hooks` 确认新钩子。OpenCode、MiMo Code 插件应重新连接更新。端口变化时也需要重新连接。

## 校验下载

```powershell
Get-FileHash .\At-Pet-windows-amd64.zip -Algorithm SHA256
```

与同一个发布版本附带的校验值比较。如果发布工作流同时提供构建证明，可用 GitHub CLI 验证：

```bash
gh attestation verify At-Pet-windows-amd64.zip --repo At-PetAdmin/At-Pet
```

## 获取测试版

从 [GitHub Actions](https://github.com/At-PetAdmin/At-Pet/actions) 对应 Build 运行的 Artifacts 下载 x64 或 ARM64 构建。CI 构建成功不等于所有硬件上都已验证。遇到问题参见 [常见问题](../faq/)；需要从源码构建参见 [构建与贡献](../development/)。
