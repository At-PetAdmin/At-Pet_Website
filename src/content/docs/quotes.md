---
title: 语录包
description: 为单只桌宠、整个宠物库或素材包设置语录。
section: 桌宠指南
order: 7
source: https://github.com/At-PetAdmin/At-Pet/blob/v2.0.0/docs/pets.md
---

## 全局与独立语录

语录使用同一 JSON 格式，可在 **桌宠（Pets）** 页面 **语录（Lines）** 下导入：可以为一只桌宠导入，也可以应用到所有桌宠。还可以把 `quotes.json` 放在 `pet.json` 旁边，在导入素材时一并带入。

## JSON 示例

```json
{
  "zh_CN": {
    "poke": ["别戳我啦～", "痒痒的！"],
    "done": ["完工啦，检查一下？"],
    "error": ["出错了，我们看看日志。"],
    "cancel": ["已取消，随时再叫我。"],
    "idle": ["要不要休息一下？"]
  },
  "en": {
    "poke": ["Hey, that tickles!"],
    "done": ["All done!"],
    "error": ["Check the logs."],
    "cancel": ["Cancelled."],
    "idle": ["Take a short break?"]
  }
}
```

| 分类 | 触发 |
| --- | --- |
| poke | 戳一戳 |
| done | 任务完成 |
| error | 任务或工具出错 |
| cancel | 任务取消；个别客户端也用于拒绝请求 |
| idle | 空闲时约每 2–5 分钟 |

语言对应界面语言；某语言缺少某分类时可回退到其他语言。每一行最多 180 字符，文件最大 2 MB。所有分类都可选。

## 优先级

同一分类依次尝试为本桌宠导入的语录、为全部桌宠导入的语录、随桌宠素材导入的 quotes.json。戳一戳最后可以回退到 pet.json 自带的 quotes。更详尽示例在程序目录 `Assets\pets\quotes.example.json`。

建议备份 `%APPDATA%\Ni-ShuWu\At-Pet` 及语录原文件，便于升级或重新导入。
