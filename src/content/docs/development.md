---
title: 构建与贡献
description: 从源码构建、测试 WinUI 3 与保留的 Avalonia 兼容客户端。
section: Agent 与开发
order: 11
source: https://github.com/At-PetAdmin/At-Pet/blob/v2.0.0/CONTRIBUTING_CN.md
---

## Windows 主客户端构建环境

- Windows，.NET 11 SDK（版本以 global.json 为准）。
- PowerShell 7（仅 eng 中脚本需要）。
- Node.js 22.18+（OpenCode、MiMo Code 插件测试需要）。

2.0 正式版 Windows 主程序不再使用 Qt 或 CMake 构建。

```powershell
git clone https://github.com/At-PetAdmin/At-Pet.git
cd At-Pet
dotnet build AtPet.slnx
dotnet test --solution AtPet.slnx
pwsh eng/package.ps1
```

最后一条为当前架构构建、检查与打包；也可加 -Arch x64 或 -Arch arm64。

## 隔离试运行

```powershell
$env:AT_PET_HOME = "$env:TEMP\at-pet-dev"
$env:AT_PET_PORT = 8799
dotnet run --project src/AtPet.WinUI
```

使用临时配置目录，避免测试覆盖真实桌宠、密钥或 Agent 设置。

| 项目 | 职责 |
| --- | --- |
| AtPet.Core | 桌宠数据、动画与行为、设置 |
| AtPet.Gateway | API、密钥、会话与权限请求 |
| AtPet.Companion | 不依赖 UI 的应用逻辑 |
| AtPet.WinUI | 窗口、绘制和托盘 |
| AtPet.Bridge | Agent hooks、MCP 与桌宠打包 |

## Avalonia 兼容客户端

主版本 WinUI 之外，v2 目录保留 C++/Avalonia 路径。需要 .NET 11 SDK、PowerShell 7、Visual Studio C++ 桌面开发工具及 CMake。

```powershell
pwsh ./v2/test-core.ps1 -Rid win-x64
dotnet run --project v2/Desktop -c Release -r win-x64 -p:NativeRid=win-x64
```

此路径可在 Windows x64 单独运行，支持六标签设置、按桌宠聊天、手动查看更新。两个客户端共用默认 API 端口，不要同时启动。macOS 尚在 [Issue #50](https://github.com/At-PetAdmin/At-Pet/issues/50) 跟踪中。

## 贡献与验证

[中文贡献指南](https://github.com/At-PetAdmin/At-Pet/blob/v2.0.0/CONTRIBUTING_CN.md) 说明贡献规范。优先以小范围 PR 完成修改，附开发环境、AI 辅助情况与实际验证；不要把自动测试作为人工评审替代。提交前检查构建、桌宠显示、设置迁移、语言、API 和自己的变更对应场景。欢迎通过 [Issues](https://github.com/At-PetAdmin/At-Pet/issues) 报告问题。
