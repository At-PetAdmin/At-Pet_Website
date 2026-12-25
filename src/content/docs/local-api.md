---
title: 本地 API
description: 2.0 本地 API 的认证、事件、状态及权限轮询契约。
section: Agent 与开发
order: 9
source: https://github.com/At-PetAdmin/At-Pet/blob/v2.0.0/docs/local-api.md
---

## 地址与访问限制

默认 `http://127.0.0.1:8765`；Agent 页可设置端口，AT_PET_PORT 环境变量优先。仅回环 Host，拒绝 Origin 请求头，JSON 请求体限制 1 MiB。不要向公网转发端口。默认除健康检查之外都需要 Bearer 密钥，详见 [本地 API 鉴权](../local-api-auth/)。

## 主要端点

| 方法 | 路径 | 权限与用途 |
| --- | --- | --- |
| GET | /health | 公开健康检查 |
| GET | /agent | 客户端检查事件与权限开关 |
| POST | /agent/event | Agent 本身上报事件 |
| POST | /agent/permission | Agent 请求权限 |
| POST | /agent/question | Agent 提问 |
| GET / DELETE | /agent/permission/&lt;id&gt; 或 /agent/question/&lt;id&gt; | 原请求者轮询或取消 |
| POST | /agent/native/claude-code | Claude Code 原生 hooks |
| POST | /agent/native/opencode | OpenCode 插件事件 |
| GET | /state | 管理员，当前状态 |
| GET | /events | 管理员，SSE 状态更新 |
| POST | /animation、/say、/summon | 管理员，控制桌宠 |

兼容旧 /event、/permission、/question 和 /agent-event/&lt;agent&gt;。管理员可代表 Agent 操作，但**不能通过 API 代替用户回答权限或问题**。

## 事件 payload

```json
{
  "agentApp": "codex",
  "sessionId": "conversation-1",
  "event": "tool_start",
  "message": "Read",
  "runId": "turn-1",
  "sequence": 2,
  "eventId": "unique-id",
  "toolCallId": "call-1"
}
```

sessionId、event 必填。Agent 凭证绑定的来源可省略 agentApp。使用 runId 区分任务轮次，新轮必须带 started、turn_start 或 turnStart: true；已结束轮次的迟到事件会忽略。sequence 在同轮递增、eventId 去重、toolCallId 区分并行工具，occurredAt 在无 sequence 时排序。

常见事件：connected、started、thinking、work、review、tool_start、tool_end、tool_failed、completed、cancelled、error、idle、session_end。工具失败不必结束整轮；子代理退出不应被当作主任务完成。

## 本机示例

请先在 [本地 API 鉴权](../local-api-auth/) 中取得当前 Agent 的请求头。以下示例将事件发送到本机桌宠，不应从网页执行：

```powershell
$payload = @{
  agentApp = 'claude-code'
  sessionId = 'documentation-demo'
  event = 'started'
  runId = 'demo-turn'
  sequence = 1
  eventId = [guid]::NewGuid().ToString()
} | ConvertTo-Json
Invoke-RestMethod http://127.0.0.1:8765/agent/event -Method Post -Headers $headers -ContentType 'application/json' -Body $payload
```

使用与你的凭证对应的 Agent 标识。测试完成后，请用同一 sessionId 和 runId 上报 completed 或 session_end；sequence 和 eventId 必须更新，以免被视为旧事件。

## 权限与提问

POST /agent/permission 携带 sessionId、toolName 等返回 202 和 requestId；POST /agent/question 需 question，可含 header、最多 20 个 choices。原请求者用同一凭证轮询对应 GET 路由：权限状态 pending、allowed_once、denied；问答为 pending、answered 或 cancelled。结果只可读取一次。

**必须至少每 5 秒轮询一次**。曾轮询的发送端连续 10 秒沉默会撤下请求；从未轮询的请求最多保留 10 分钟。发送端应在 At-Pet 不可用时回退 Agent 原生交互。不要用自动授权代替用户操作。

权限描述应完整发送，不要自行截断。界面最多显示 20,000 字符并提醒更长的内容。

## 错误响应

| 状态 | 含义 |
| --- | --- |
| 400 | 参数错误 |
| 401 | 密钥缺失或未知 |
| 403 | Host / Origin 不合法、Agent 不匹配、管理员权限不足 |
| 404 | 路由或请求不存在 / 非本人 |
| 405 | 方法不允许 |
| 409 | 关闭接收事件或权限转发等 |
| 413 / 415 / 408 | 请求过大、非 JSON、超时 |
| 429 | 太多连接流、开放请求或未处理桌宠指令 |

详细限制、兼容路由和边界条件请以 [2.0.0 上游契约](https://github.com/At-PetAdmin/At-Pet/blob/v2.0.0/docs/local-api.md) 为准。
