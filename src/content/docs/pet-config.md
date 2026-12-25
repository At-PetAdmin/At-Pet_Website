---
title: 动画与 pet.json
description: 2.0 兼容 pet.json 的精灵表、动画、方向与帧率配置。
section: 桌宠指南
order: 6
source: https://github.com/At-PetAdmin/At-Pet/blob/v2.0.0/docs/pets.md
---

## 一个基础配置

以下示例为 512 × 384 图片，每帧 128 × 128，三行各四帧。

```json
{
  "name": "My Little Cat",
  "sprite": "spritesheet.png",
  "cell": [128, 128],
  "scale": 1.5,
  "fps": 8,
  "defaultAnimation": "idle",
  "animations": {
    "idle": { "row": 0, "frames": 4 },
    "walk": { "row": 1, "frames": 4 },
    "sleep": { "row": 2, "frames": 4, "fps": 4 }
  },
  "quotes": ["我在这儿陪你。"]
}
```

## 基础字段

| 字段 | 用途 |
| --- | --- |
| name | 桌宠名称，最多 100 字符 |
| sprite | 同一目录的图片名 |
| cell | 单帧宽高，默认 128 × 128 |
| scale | 显示缩放 0.25–8，实际边长限制 80–480 像素 |
| fps | 默认帧率 1–30，默认 8 |
| defaultAnimation | 缺省动画，默认为 idle 或第一个动画 |
| animations | 动画名到帧配置的映射 |
| quotes | 戳一戳的备用语录 |

行号和帧索引从 0 开始。每个动画可以设置 `row` 加连续 `frames` 数量、显式 `frames` 数组，或首尾均包含的 `start` / `end`。支持各动画独立 fps；最多 256 帧，跳过图片外的帧。

## 动画名称

| 名称 | 状态 |
| --- | --- |
| idle / walk / sleep | 空闲、移动、睡眠 |
| walkLeft / walkRight | 左右方向专用行走 |
| interact | 戳一戳 |
| thinking / tool | 思考、调用工具 |
| work / review | MCP 或 API 上报的工作、审阅 |
| permission | 等待权限 |
| done / cancelled / error | 完成、取消、错误 |

所有动画可选，缺失时回退到 defaultAnimation。共用 walk 画成朝右，向左时镜像；方向专用动画不会额外镜像。

## 旧格式兼容

支持 spriteSheet、frameWidth / frameHeight、pokeQuotes 等旧字段；row_counts 的固定顺序为 idle、walk、sleep、thinking、work、review、error、done、cancelled、tool、interact、permission。2.0 不再使用 animationGroups（例如 rest 轮换组）。新素材优先采用具名 animations。

可在桌宠库预览并设置不同动作的帧率；示例与限制参见 [上游宠物格式](https://github.com/At-PetAdmin/At-Pet/blob/v2.0.0/docs/pets.md)。
