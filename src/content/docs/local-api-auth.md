---
title: 本地 API 鉴权
description: 2.0 默认 Bearer 密钥、隔离规则、新版桥接与排查。
section: Agent 与开发
order: 10
source: https://github.com/At-PetAdmin/At-Pet/blob/v2.0.0/docs/local-api.md
---

## 默认鉴权

除 GET /health 外，默认需要 `Authorization: Bearer <token>`。缺失或未知密钥返回 401；权限不足、错误 Agent 或不受信任的 Host / Origin 返回 403。新版允许在 Agent 页关闭密钥要求；关闭后任何本地进程都拥有完整访问权限，因此建议保持开启。

## 凭证存放在哪里

首次启动生成每个 Agent、external 与 admin 对应的密钥，位于：

```text
%LOCALAPPDATA%\Ni-ShuWu\At-Pet\api-security\clients.json
```

仅当前用户与 SYSTEM 可读取目录。文件损坏时 API 停用且保留原文件，不静默关闭鉴权。备份后修复，必要时关闭 At-Pet 再重新签发；重置此文件会使原密钥失效。绝不上传、打印或把 token 写进代码、工单和截图。

| 条目 | 用途 |
| --- | --- |
| admin | 全局状态、SSE、控制桌宠或任意 Agent |
| 每个 Agent | 该 Agent 的事件和请求 |
| external | 通用外部本地发送端 |

## 发送端怎样找密钥

新版 atpet-bridge 和官方发送端按顺序读取：

1. AT_PET_API_TOKEN_ 加上归一化后的 Agent 键（例如 CODEX）。
2. AT_PET_API_TOKEN。
3. 凭据文件（AT_PET_CREDENTIALS 可以覆盖其位置）。

自动发送端不会使用 admin 条目。正常接入无需自己复制 token；通过安全的本地脚本访问时，只读取当前 Agent 的密钥。

```powershell
$storePath = Join-Path $env:LOCALAPPDATA 'Ni-ShuWu/At-Pet/api-security/clients.json'
$store = Get-Content -LiteralPath $storePath -Raw | ConvertFrom-Json
$agentToken = ($store.clients | Where-Object id -eq 'claudecode').token
$headers = @{ Authorization = "Bearer $agentToken" }
Invoke-RestMethod http://127.0.0.1:8765/agent -Headers $headers
```

示例仅在本机使用；使用实际客户端 id，避免输出变量。仅管理员能执行全局控制。

## 升级与排查

- 健康检查成功但事件 401：重新连接 Agent、重启它，并确认端口及凭证文件正确。
- 403：检查是否跨 Agent 操作、使用非管理员密钥调用全局接口、或发出了含 Origin 的网页请求。
- 409：检查是否关闭接收事件/转发权限或试图取消原生 HTTP hook 的请求。
- 请求消失：等待答复的发送端需同一密钥至少每 5 秒轮询一次。
- 密钥文件损坏：先关闭程序并备份；不要随意删除或关闭鉴权。重新签发后需检查接入。

密钥用于分隔 Agent 与 Windows 用户，不防范以当前用户身份运行的恶意程序。不要把 API 端口转发到网络。完整契约见 [本地 API](../local-api/) 和 [上游说明](https://github.com/At-PetAdmin/At-Pet/blob/v2.0.0/docs/local-api.md)。
