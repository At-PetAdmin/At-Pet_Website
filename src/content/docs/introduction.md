---
title: 认识 At-Pet
description: 认识 At-Pet 2.0：Windows 桌宠、Agent 状态与新版桌面架构。
section: 开始使用
order: 1
source: https://github.com/At-PetAdmin/At-Pet/blob/v2.0.1/README_CN.md
---

## 它能陪你做什么

At-Pet 2.0 是使用 C# 15、.NET 11 和 WinUI 3 构建的 Windows 桌宠。桌宠可以拖动、戳一戳、自由移动，或落到任务栏；透明区域的点击会穿过窗口。

它能接收 Agent 的任务、工具调用、权限请求和提问。任务页集中显示进行中的会话、待处理请求和最近结果。20 种 Agent 已登记，其中 9 种支持直接连接。每种 Agent 可以选自己的桌宠，也可在本地 API 设置中启用子代理桌宠。

## 先带一只回家

1. 前往 [下载与安装](../installation/)，选择 x64（amd64）或 ARM64 安装程序。
2. 双击安装到当前账户（默认 `%LOCALAPPDATA%\Programs\At-Pet`），然后从开始菜单启动 **At-Pet**。
3. 在桌宠右键菜单或托盘打开设置。参考 [日常互动](../interaction/)。

## 换成喜欢的模样

- [宠物库与导入](../pet-library/)：五只内置桌宠、预览、尺寸与速度、自定义素材。
- [动画与 pet.json](../pet-config/)：精灵表、动作和帧配置。
- [语录包](../quotes/)：全局、独立与随素材导入的语录。

## 连接工作流

从 [Agent 接入](../agents/) 开始。新版桥接程序直接读取 hook 并上报事件；MCP 与 [本地 API](../local-api/) 也可用于自定义接入。桌宠不会扫描 Agent 进程或读取未接入的会话。权限请求不会抢走当前输入焦点。

## 版本与平台

本网站主要说明 **2.0.1 Windows 正式版**。兼容 Windows 10 / 11；Windows 10 目前仅在最终版本 22H2 上进行了测试，其他 Windows 10 版本尚未验证。正式版提供 x64 和 ARM64 安装程序，macOS 的窗口、原生集成和发布工作仍由 [Issue #50](https://github.com/At-PetAdmin/At-Pet/issues/50) 跟踪，并非已经发布。保留的 Avalonia 兼容客户端见 [构建与贡献](../development/)。

At-Pet 使用 [MIT 许可证](https://github.com/At-PetAdmin/At-Pet/blob/v2.0.1/LICENSE)。内置 Octocat 桌宠为同人作品，与 GitHub 无关。具体行为以 [对应版本的上游文档](https://github.com/At-PetAdmin/At-Pet/blob/v2.0.1/README_CN.md) 为准。
