# Vehicle Training Map Editor Case Study Specification

## Status

Design approved. Written specification pending final user review before implementation planning.

## Goal

Publish the first bilingual professional project case study for a tile-based vehicle-training map editor developed at KeyBridge Technologies. The case study must demonstrate independent frontend ownership, large-grid rendering, editor interaction design, and honest early user feedback without exposing confidential product visuals, source code, internal files, or unsupported business results.

## Scope

This phase includes:

- One Chinese and one English MDX entry in the existing `work` Content Collection.
- A featured project card on both localized homepages and work listing pages.
- Localized project detail pages using the existing routes and detail template.
- Existing organization, role, date, tags, and confidentiality metadata.
- Content validation, translation routing, build coverage, and browser tests.

This phase excludes:

- Screenshots, reconstructed interfaces, cover images, diagrams, logos, or other visual assets.
- Source code, downloadable map files, file-format details, external links, or live demos.
- Internal product names, client names, training-site details, proprietary workflows, or unreleased product behavior.
- Claims about final production release, long-term adoption, performance benchmarks, frame rates, or business metrics.
- Schema, component, route, resume, deployment, or Cloudflare changes.

## Confidentiality policy

The project may be publicly associated with KeyBridge Technologies. The case study may describe the approved problem domain, interaction model, technology choices, tested grid size, implementation approach, and approximately one week of early user trial feedback.

Set `confidential: true` so the existing project detail page displays its localized confidentiality notice. Do not add a `coverImage`, project asset directory, or external link. Do not recreate the interface from memory or publish imagery derived from the original product.

## Content files

Create exactly two entries:

```text
web/src/content/work/
├── vehicle-training-map-editor.zh.mdx
└── vehicle-training-map-editor.en.mdx
```

Both entries use:

- `translationKey: vehicle-training-map-editor`
- `slug: vehicle-training-map-editor`
- `startedAt: 2024-03`
- `endedAt: 2024-05`
- `featured: true`
- `draft: false`
- `organization: KeyBridge Technologies`
- `confidential: true`
- No `coverImage`
- No `links`

The Chinese role is `独立前端开发`. The English role is `Sole Frontend Engineer`.

Use the following tags in both entries:

```yaml
tags:
  - Vue
  - Quasar
  - SVG
  - Viewport-based Rendering
  - Interactive Editor
```

## Chinese entry

Use this frontmatter:

```yaml
---
locale: zh
translationKey: vehicle-training-map-editor
slug: vehicle-training-map-editor
title: 车辆培训场景地图编辑器
summary: 为车辆驾驶培训场地设计者开发的图块式地图编辑器，支持大型地图区域渲染、批量图块放置、空间精度调整和本地文件导入导出。
startedAt: 2024-03
endedAt: 2024-05
tags:
  - Vue
  - Quasar
  - SVG
  - Viewport-based Rendering
  - Interactive Editor
featured: true
draft: false
organization: KeyBridge Technologies
role: 独立前端开发
confidential: true
---
```

Use this body:

```md
## 项目概述

这是一款面向车辆驾驶培训场地设计者的图块式地图编辑器。用户可以配置地图尺寸，在网格中放置道路、路障和车辆等地图块，并通过本地文件导入或导出地图，供驾驶模拟器等公司产品使用。

作为项目唯一的前端开发者，我独立负责编辑器的前端架构与完整实现。项目使用 Vue 和 Quasar 构建界面及交互，并通过 SVG 渲染地图网格与地图块。

## 大型地图区域渲染

编辑器在开发阶段测试了最高 1,000 × 1,000 的地图尺寸，即最多一百万个潜在网格单元。地图也可能具有极端宽高比，无法在屏幕中完整显示。

为了避免一次性创建全部 SVG 节点，编辑器根据当前视口计算渲染范围，仅生成可见区域及外围约 10% 的缓冲内容，在控制渲染开销的同时保持滚动和编辑的连续性。

## 矩形批量放置

道路和路障经常需要连续覆盖较大区域。编辑器提供矩形绘制工具，允许用户一次性为选定范围填充相同地图块，减少逐格操作。

## 可调整空间精度

用户可以调整地图的网格精度，在需要细致设计的区域使用更小的空间单位。例如，将原本以一米为单位的放置精度提高到半米，从而支持更精确的场景布局。

## 结果

项目完成了初期 Demo，并交付目标用户进行约一周的试用。试用期间，用户对编辑体验和整体产品效果给出了积极反馈。由于观察周期有限，本案例不对长期使用情况或最终业务指标作进一步推断。
```

## English entry

Use this frontmatter:

```yaml
---
locale: en
translationKey: vehicle-training-map-editor
slug: vehicle-training-map-editor
title: Vehicle Training Map Editor
summary: A tile-based editor for vehicle-training environment designers, with viewport-based rendering, bulk tile placement, adjustable spatial resolution, and local file import and export.
startedAt: 2024-03
endedAt: 2024-05
tags:
  - Vue
  - Quasar
  - SVG
  - Viewport-based Rendering
  - Interactive Editor
featured: true
draft: false
organization: KeyBridge Technologies
role: Sole Frontend Engineer
confidential: true
---
```

Use this body:

```md
## Project overview

This was a tile-based map editor for vehicle-training environment designers. Users could configure map dimensions, place tiles such as roads, barriers, and vehicles on a grid, and import or export map files for use in other company products such as driving simulators.

As the sole frontend engineer, I independently designed and implemented the client-side editor. The interface and interactions were built with Vue and Quasar, while SVG was used to render the grid and individual map tiles.

## Viewport-based rendering

The editor was tested with maps up to 1,000 × 1,000 cells, representing as many as one million potential grid positions. Maps could also have extreme aspect ratios that could not be displayed in full.

Instead of creating SVG nodes for the entire map, the editor calculated the active viewport and rendered only the visible area with approximately 10% overscan. This controlled rendering costs while preserving continuous navigation and editing.

## Rectangle placement tool

Roads and barriers often needed to cover large continuous areas. A rectangle placement tool allowed users to fill a selected region with the same tile instead of editing every cell individually.

## Adjustable spatial resolution

Users could adjust the grid resolution when more precise placement was required. For example, an area originally edited at one-meter intervals could be refined to support half-meter placement.

## Outcome

The project reached an initial demo and was provided to target users for approximately one week of trial use. Early feedback on the editing experience and overall product was positive. Because the observation period was limited, this case study makes no claims about long-term adoption or final business metrics.
```

## Existing-system integration

No production interface changes are required. The current implementation already:

- Validates bilingual work metadata through `workSchema`.
- Publishes non-draft work entries in reverse chronological order.
- Displays featured entries on the homepage.
- Generates `/work/vehicle-training-map-editor/` and `/en/work/vehicle-training-map-editor/`.
- Resolves the alternate language through the shared `translationKey`.
- Displays organization, role, dates, tags, and the confidentiality notice.
- Renders project cards and detail pages without requiring a cover image.

The two localized entries must remain separate authored documents. Do not add runtime translation or fallback content.

## Testing

Content tests must prove:

- Both entries pass the existing `workSchema`.
- They share the expected `translationKey` and slug while using different locales.
- Both entries are published, featured, confidential, and contain no cover image or external links.
- The Chinese and English titles, summaries, organization, role, dates, and tags match the approved values.
- Published work selectors return the correct localized entry.
- Translation lookup connects the two entries.

Build and browser tests must prove:

- Both localized detail routes are generated.
- The project appears on both localized homepages and work listing pages.
- Each project card links to its locale-specific detail route.
- The detail page displays the correct localized title, organization, role, content, and confidentiality notice.
- Language switching from either detail page opens the corresponding localized route.
- No image, broken image placeholder, or external-link section is rendered.
- Existing axe and horizontal-overflow checks remain green.

## Acceptance criteria

- Exactly two approved bilingual MDX entries are added.
- The project is featured and publicly associated with KeyBridge Technologies.
- The case study accurately describes the approved technical scope and early trial feedback.
- Confidentiality is visibly indicated and no visual or downloadable artifact is added.
- No unsupported result, benchmark, production-release, or long-term-adoption claim is introduced.
- No schema, component, route, resume, deployment, or infrastructure change is made.
- Formatting, linting, content validation, unit tests, type checking, static build, Playwright, and axe checks pass.
