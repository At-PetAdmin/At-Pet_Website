---
title: Agent 接入
description: 使用 2.0 桥接程序、插件、MCP 或 HTTP 接入 Agent。
section: Agent 与开发
order: 8
source: https://github.com/At-PetAdmin/At-Pet/blob/v2.0.1/docs/integrations.md
---

## 选择接入方式

打开 **Agent** 页，展开对应 Agent，按照它提供的方式连接。20 种已登记的来源并不代表每一种都可一键连接。

| Agent | 方式 |
| --- | --- |
| Claude Code、OpenAI Codex、Qwen Code、Qoder、WorkBuddy、Command Code | 连接：写入对应 hooks |
| GitHub Copilot | 连接：在用户目录 .copilot/hooks 添加独立 hook |
| OpenCode、Xiaomi MiMo Code | 连接：安装插件 |
| ZCode、Kimi Code、DeepSeek Harness、PenguinHarness、Trae、Qoder CN | 复制 hooks，自行合并配置 |
| Xiaomi MiMoAgent | 使用桥接命令启动 |
| Antigravity、Gemini CLI、Grok Build、Windsurf | MCP 或本地 API |

连接会保留其他配置，并在原配置附近创建备份，不直接写入密钥。完成后重启 Agent。Claude Code 需 2.1.335 或更高版本以兼容 `Interrupt`；OpenAI Codex 若此前已接入，请重新连接一次，重启 Codex 后在 `/hooks` 中确认并信任新增的 `Interrupt` 钩子。对于同一个 Codex `turn_id`，At-Pet 只记录先收到的 `Stop`（完成）或 `Interrupt`（取消）结果；拒绝或中断单次工具调用不会结束整轮任务，`SessionEnd` 只断开会话。

手动整合不同 Agent 时，使用应用“复制”得到实际路径和端口，避免覆盖已有 hooks。详细配置与示例见 [上游接入指南](https://github.com/At-PetAdmin/At-Pet/blob/v2.0.1/docs/integrations.md#adding-the-hooks-yourself)。

## 本地桥接

新版独立程序 `atpet-bridge.exe` 读取 hook、查找密钥、转换为统一事件，不再依赖 Node.js 来执行普通 hook。首次连接安装到：

```text
%LOCALAPPDATA%\Ni-ShuWu\At-Pet\bridge\atpet-bridge.exe
```

用户目录路径含空格等特殊字符时可能安装在 `C:\ProgramData\At-Pet-<你的用户 SID>`。应用升级会更新独立桥接，OpenCode 和 MiMo Code 插件需重新连接。

## MCP

MCP 并不会自动监听 Agent 生命周期。配置好服务器后，可以要求 Agent 调用连接检查与事件上报工具：

```json
{
  "mcpServers": {
    "at-pet": {
      "command": "C:/path/to/At-Pet/bridge/atpet-bridge.exe",
      "args": ["mcp"],
      "env": { "AT_PET_AGENT_APP": "gemini-cli" }
    }
  }
}
```

替换为真实程序路径与 Agent 标识；非默认端口设置 AT_PET_URL。自定义发送端可参考 [本地 API](../local-api/)。

## 先验证本地连接

```powershell
Invoke-RestMethod http://127.0.0.1:8765/health
```

健康检查成功表示服务监听正常，不代表 hook 鉴权成功。确认 Agent 已重新启动，查看 Agent 页最近连接信息；若桥接报错，可用上游指南中的 `--strict` 和 `--print` 诊断，后者只预览要上报的事件。不要公开捕获的 hook 内容，因为可能包含提示词和工具记录。凭证说明见 [本地 API 鉴权](../local-api-auth/)。

## 权限请求与提问

支持 hook 或插件回传的 Agent 可在桌宠处显示“允许一次 / 拒绝”。关闭窗口按拒绝处理；At-Pet 不可用或关闭权限转发时应回退至 Agent 原生交互。拒绝一个工具不会结束整轮任务。

## 断开与从旧版本迁移

如需断开，移除包含 `atpet-bridge` 的 hook，或删除 At-Pet 写入的文件（GitHub Copilot 的 `atpet.json`，OpenCode 的 `at-pet.ts` 与 `client-auth.mjs`，MiMo Code 的 `at-pet.js` 与 `at-pet-client-auth.mjs`）。

重新连接 OpenCode 与 MiMo Code 插件以获取更新。普通 hook 改为 `atpet-bridge`；旧 Node 发送端仍保留协议兼容，但“连接”无法检测 Agent 内部安装的插件（如 Claude Code、Codex、WorkBuddy 或 GitHub Copilot 的 `copilot plugin uninstall at-pet-copilot`），请移除旧插件以免重复上报。端口改变后重新连接或复制配置。
