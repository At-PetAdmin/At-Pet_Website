---
title: 构建与贡献
description: 从源码构建、测试 WinUI 3 与保留的 Avalonia 兼容客户端。
section: Agent 与开发
order: 11
source: https://github.com/At-PetAdmin/At-Pet/blob/v2.0.1/CONTRIBUTING_CN.md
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

最后一条会用临时配置启动应用、发送事件并生成当前用户安装程序（首次运行会下载并校验便携版 Inno Setup 到 `artifacts/tools`，产物输出到 `artifacts/package`）；也可加 `-Arch x64` 或 `-Arch arm64`。`eng/test-installer.ps1` 会创建真实快捷方式和卸载记录，请仅在独立测试账户下运行。

每个 PR 的 **Build** 都会在全新的 x64 和 ARM64 Windows 环境中验证安装、升级、修复和卸载，在 **Summary** 中提供 `At-Pet-windows-amd64-Setup.exe` / `At-Pet-windows-arm64-Setup.exe` 和 SHA-256（保留 14 天，未经签名，仅供测试）。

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

此路径可在 Windows x64 单独运行，支持六标签设置、按桌宠聊天、手动查看更新。更换模型提供商会清空所有桌宠当前打开的对话，清除提供商会关闭这些对话窗口；会话运行期间也可以随时开关子代理独立桌宠。2.0.1 还修复了旧请求覆盖新对话提示和 MiMo Code 绑定失效的问题。两个客户端共用默认 API 端口，不要同时启动。macOS 尚在 [Issue #50](https://github.com/At-PetAdmin/At-Pet/issues/50) 跟踪中。

## 贡献与验证

[中文贡献指南](https://github.com/At-PetAdmin/At-Pet/blob/v2.0.1/CONTRIBUTING_CN.md) 说明贡献规范。优先以小范围 PR 完成修改，附开发环境、AI 辅助情况与实际验证；不要把自动测试作为人工评审替代。提交前检查构建、桌宠显示、设置迁移、语言、API 和自己的变更对应场景。欢迎通过 [Issues](https://github.com/At-PetAdmin/At-Pet/issues) 报告问题。
