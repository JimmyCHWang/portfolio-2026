# PnKU 兴趣项目与分类展示设计

## 状态

已批准，实施计划待批准。

## 目标

在现有兴趣项目中引入显式分类，并新增双语开源项目案例 **Puzzle and Key Universe (PnKU) Website**。兴趣列表页按 `Mahjong` 与 `Puzzle Hunt` 分组，首页继续使用现有扁平精选项目布局。

本设计只描述公开、脱敏的产品和工程信息，不包含活动题目答案、工单内容、用户隐私、后台信息、未公开活动资料或当前比赛站点数据。

## 信息架构

### 页面范围

- 中文兴趣列表：`/interests/`
- 英文兴趣列表：`/en/interests/`
- 中文 PnKU 详情：`/interests/pnku-website/`
- 英文 PnKU 详情：`/en/interests/pnku-website/`

不新增其他路由。

### 分类

兴趣项目使用以下稳定分类值：

```ts
type InterestCategory = "mahjong" | "puzzle-hunt";
```

分类显示名称：

| 分类值        | 中文        | 英文        |
| ------------- | ----------- | ----------- |
| `mahjong`     | 麻将        | Mahjong     |
| `puzzle-hunt` | Puzzle Hunt | Puzzle Hunt |

分类顺序固定为 `mahjong`、`puzzle-hunt`。列表页只显示包含已发布项目的分类；所有项目均为空时继续使用现有全页空状态。

现有 ScoreMJ 与 MCR Helper 的中英文内容均归入 `mahjong`。PnKU 的中英文内容归入 `puzzle-hunt`。

### 首页边界

首页继续从已发布兴趣项目中选取 `featured` 条目，并使用现有扁平项目网格。首页不得显示分类标题、分类空状态或分组容器。

PnKU 首版设置为 `featured: false`，不进入首页精选兴趣项目。

## 内容接口

`interestSchema` 在共享项目字段之上增加必填 `category`：

```ts
const interestCategorySchema = z.enum(["mahjong", "puzzle-hunt"]);

const interestSchema = projectSchema.extend({
  category: interestCategorySchema,
});
```

`workSchema` 和职业项目接口保持不变。分类不可通过标签、文件名或目录位置推断。

兴趣列表页使用显式分类值分组，并沿用现有内容 selector 对 locale、draft 和日期的处理。每个分类内部保持 selector 返回的既有排序，不修改源数组。

## PnKU 案例内容

### Metadata

| 字段             | 中文                                                                                        | 英文                                                                                                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `locale`         | `zh`                                                                                        | `en`                                                                                                                                                                |
| `translationKey` | `pnku-website`                                                                              | `pnku-website`                                                                                                                                                      |
| `slug`           | `pnku-website`                                                                              | `pnku-website`                                                                                                                                                      |
| `title`          | Puzzle and Key Universe（PnKU）网站                                                         | Puzzle and Key Universe (PnKU) Website                                                                                                                              |
| `summary`        | 面向 Puzzle Hunt 活动的开源平台；作为核心贡献者之一，参与平台功能、活动定制开发与线上运维。 | An open-source platform for Puzzle Hunt events; contributed as a core collaborator across platform features, event-specific development, and production operations. |
| `startedAt`      | `2023-06`                                                                                   | `2023-06`                                                                                                                                                           |
| `endedAt`        | 省略                                                                                        | 省略                                                                                                                                                                |
| `category`       | `puzzle-hunt`                                                                               | `puzzle-hunt`                                                                                                                                                       |
| `featured`       | `false`                                                                                     | `false`                                                                                                                                                             |
| `draft`          | `false`                                                                                     | `false`                                                                                                                                                             |

标签固定为：

- React
- TypeScript
- Python
- Ant Design
- Puzzle Hunt
- Operations

公开链接：

- `GitHub`：`https://github.com/PKUPC/pnku-website`
- 中文 `P&KU3（上）静态站` / 英文 `P&KU3 Part I archive`：`https://pnku3a.pkupuzzle.art/home`

### 角色与时间

- 参与时间为 2023 年 6 月至今。
- 身份表述为“核心贡献者之一” / “Core contributor”。
- 不得使用“主要负责人”“项目负责人”“Lead”或任何暗示独立负责整个项目的表述。
- 项目采用活动驱动的维护模式：平时保持维护，在筹备新活动时根据活动需求集中开发。

### 正文结构

正文按以下顺序编写：

1. **项目概述**
   - 说明 PnKU Website 是面向 Puzzle Hunt 活动的开源平台。
   - 平台用于 PnKU2、PnKU3（上）和 PnKU3（中）三场活动。
   - 说明项目是多人协作成果。

2. **平台架构**
   - 前端使用 React、TypeScript、Vite、Ant Design、Tailwind CSS、React Router 和 SWR。
   - 后端使用 Python，并包含 Sanic、Flask、Pydantic 与 SQLAlchemy。
   - 数据库采用 MariaDB / MySQL。
   - 服务端以操作记录持久化、计算状态驻留内存的状态机方式组织活动逻辑。
   - 部署体系使用 Docker 与 Nginx。
   - 架构说明来自公开仓库配置与文档，不归属为个人独立设计。

3. **平台功能贡献**
   - 以前端开发为主要职责。
   - 参与站内信、工单和提示系统等页面功能与交互开发。
   - 不虚构独立完成范围、实现指标或采用率。

4. **活动定制开发**
   - 为部分复杂交互题开发前端页面。
   - 同时开发与这些交互对应的 Python `adhoc` 状态转换逻辑。
   - 不公开题目答案、解法、未公开机制或当前活动内容。
   - 不将案例截图中的题目创作归于本人。

5. **活动规模与运维**
   - 最新一场活动约有 700+ 支有效参赛队伍和约 2,000 名用户。
   - 作为三人运维团队成员参与问题定位、恢复操作与全流程监控。
   - 活动期间发生两次持续至少 10 分钟的服务中断，以及若干短时波动和在线更新。
   - 其中一次服务恢复操作由本人直接负责。
   - 不补充未经确认的事故根因、精确恢复时间、SLA、可用率或改进指标。

6. **维护状态**
   - 当前处于维护状态。
   - 后续开发主要随新活动筹备和需求集中进行。

### 公开来源

- 仓库与项目简介：`https://github.com/PKUPC/pnku-website`
- 前端配置：`https://github.com/PKUPC/pnku-website/blob/main/frontend/package.json`
- 后端配置：`https://github.com/PKUPC/pnku-website/blob/main/backend/pyproject.toml`
- 开发文档：`https://github.com/PKUPC/pnku-website/blob/main/docs/development.md`
- 部署文档：`https://github.com/PKUPC/pnku-website/blob/main/docs/deployment.md`
- 开源许可证：`https://github.com/PKUPC/pnku-website/blob/main/LICENSE.md`

## 图片与著作权

两张用户提供的公开截图转换为移除元数据的 WebP，保留原始尺寸和完整画面，不裁切、不修改画面内容：

- `web/public/assets/interests/pnku/pnku3-home.webp`
- `web/public/assets/interests/pnku/pnku3-interactive-puzzle.webp`

图片仅在 PnKU 中英文详情页正文中使用，不设置为 `coverImage`。

### 活动主页截图

- 中文图注：`P&KU3（上）活动主页；主题插画著作权：Winfrid`
- 英文图注：`P&KU3 Part I homepage; key artwork © Winfrid`
- 图片 alt 只描述活动主页界面，不描述人物身份或推断未确认的视觉设定。

### 题目页面截图

- 中文图注：`P&KU3（上）交互题页面示例；题目作者：esc`
- 英文图注：`Interactive puzzle page from P&KU3 Part I; puzzle author: esc`
- 图片 alt 只描述交互题页面布局。
- 正文明确该截图用于展示平台支持的活动定制界面，不暗示该题由本人创作或实现。

两张图片均使用带固有宽高的懒加载 `<img>`，链接到自身 WebP 原图，并在新标签页打开。复用现有 `.prose-content` 图片样式。

## 页面表现

兴趣列表页为每个非空分类渲染语义化 `<section>` 与 `<h2>`，每组内部复用现有 `ProjectGrid`。分类之间使用现有 section spacing 和设计 token，不增加新的品牌视觉。

分组实现应是兴趣列表页专用能力，不影响职业项目列表和首页。不得增加 React hydration、动画库或图片组件依赖。

## 测试要求

### Schema 与内容测试

- `interestSchema` 接受两个合法分类并拒绝缺失或非法分类。
- ScoreMJ 与 MCR Helper 的四份内容均属于 `mahjong`。
- PnKU 两份内容均属于 `puzzle-hunt`。
- PnKU 中英文 metadata、时间、标签、链接和正文严格分离且一致。
- 正文包含平台功能、活动定制、运维职责、规模数据、事故边界和维护状态。
- 图片只引用 `.webp`，两种语言均包含正确署名。

### 组件与路由测试

- 兴趣列表页按 Mahjong、Puzzle Hunt 顺序渲染。
- 每个项目只出现在对应分类中。
- 空分类不渲染；所有项目为空时显示现有空状态。
- 首页继续使用扁平网格，且不显示分类标题。
- 中英文 PnKU 详情页、语言切换与 canonical 路径正确。
- GitHub 与历史静态站链接正确。
- 两张图片、alt、图注与署名可见。

### 浏览器与可访问性测试

- 中文和英文兴趣列表、PnKU 详情页无 serious/critical axe 问题。
- 375px、768px 与桌面视口无横向溢出。
- 分类标题层级正确，外部链接具有可访问名称。
- 图片保持宽高比且不溢出正文容器。

## 合规边界

- 不自动访问、测试或调用当前比赛域名。
- 不分析当前比赛站点源码、Source Map、接口、请求或非公开技术资料。
- 不包含题目答案、解法、未公开内容、工单正文、用户数据或后台截图。
- **明确例外（用户指示）：** 此特定用户提供的完整画幅 `pnku3-interactive-puzzle.webp` 获准保持不变公开发布，即使其提交字段显示了一个值；题目仍署名 esc，活动主页插画仍署名 Winfrid。该例外不改变其他所有内容不得发布题目答案或私密材料的通用规则。
- 不将其他贡献者的工作、视觉作品或题目创作归于本人。
- 不添加未经确认的队伍数、用户数、稳定性、恢复时间或业务指标。
- 本阶段不部署、不推送、不创建 GitHub Actions。

## 验收标准

- 兴趣列表页具有稳定、类型安全的两类分组，首页视觉和信息架构保持不变。
- PnKU 中英文案例准确体现核心贡献者、前端为主的全栈开发、活动定制和生产运维经验。
- 三场活动、公开规模和事故处置表述与已确认事实一致。
- 图片署名完整，未错误归属题目或视觉作品。
- 所有测试和静态构建通过，且没有引入新的客户端运行时依赖。
