---
title: 常见问题
description: 从 2.0 启动、升级、Agent 和 API 问题定位下一步。
section: 开始使用
order: 3
source: https://github.com/At-PetAdmin/At-Pet/blob/v2.0.1/README_CN.md
---

## macOS 和 Linux 能用吗

2.0.1 正式桌面包为 Windows x64 / ARM64 安装程序。兼容 Windows 10 / 11；Windows 10 目前仅在最终版本 22H2 上进行了测试，其他版本尚未验证。macOS 是 [#50](https://github.com/At-PetAdmin/At-Pet/issues/50) 中的后续工作，不代表已发布；官网可在其他平台浏览。

## 找不到桌宠或无法启动

确认架构匹配并使用官方安装程序安装（默认位于 `%LOCALAPPDATA%\Programs\At-Pet`），文件缺失时可再次运行同版安装程序修复。若使用仅提供 ZIP 的历史版本，请完整解压到空文件夹后再运行 `AtPet.exe`。2.0 主版本不需要 Qt。检查系统托盘隐藏图标区域。校验下载完整性见 [下载与安装](../installation/)。

升级前备份用户配置和自定义素材。1.x 的偏好不保证全迁移。新版 WinUI 的部分旧功能仍未恢复；可按需单独使用 [Avalonia 兼容客户端](../development/)。

## Agent 没反应

确认 At-Pet 正运行，Agent 页显示 API 正常，重新连接并重启 Agent；Codex 请在 `/hooks` 中确认已启用 `Interrupt`，OpenCode 和 MiMo Code 重新安装当前插件。MCP 不会自动上报所有事件。

```powershell
Invoke-RestMethod http://127.0.0.1:8765/health
```

若 health 成功而事件失败，检查密钥与端口，参考 [Agent 接入](../agents/) 和 [本地 API 鉴权](../local-api-auth/)。

## 为什么权限请求消失

直接 API 发送端需要使用同一个密钥每隔至多 5 秒轮询。曾经轮询后 10 秒无请求会撤下窗口。拒绝一个工具并非整轮取消；发生故障应回到 Agent 本身的确认界面。

## 为什么网页调用本地 API 会返回 403

仅允许回环 Host，拒绝 Origin。应使用本地可信程序集成，不要让文档网页访问本地桌宠服务。401 则可能是密钥缺失或无效。见 [本地 API](../local-api/)。

## 动画和语录不符合预期

核对精灵表尺寸、帧号、方向、帧数和帧率。2.0 不再使用 animationGroups。检查桌宠独立语录、全局语录以及随素材导入的 quotes.json。参见 [动画配置](../pet-config/) 和 [语录包](../quotes/)。

## 还没有解决

在 [GitHub Issues](https://github.com/At-PetAdmin/At-Pet/issues) 提供版本、Windows 版本与 CPU 架构、复现步骤和错误信息；谨慎清理日志中的隐私、密钥和 Agent 提示词。
