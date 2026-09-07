# Portfolio 2026

面向招聘者的双语静态 Portfolio。中文位于 `/`，英文位于 `/en/`；中英文 LaTeX 简历会在网站构建前通过 Docker 编译并复制到静态资源目录。

生产域名：`https://portfolio.jimmychwang.com`

## 技术栈

- Astro 静态生成、React、TypeScript、Tailwind CSS 4
- Astro Content Collections + MDX
- Radix primitives、少量 shadcn 风格本地组件、Lucide
- Vitest、Playwright、axe
- Docker、XeLaTeX、固定 digest 的 TeX Live 镜像
- Cloudflare Pages Direct Upload；不使用 GitHub Actions 或 Cloudflare Git integration

## 环境

- Node `26.5.0`
- pnpm `11.13.0`
- Docker Desktop

使用 Volta 时可执行：

```sh
volta install node@26.5.0 pnpm@11.13.0
pnpm setup:worktree
```

`setup:worktree` 会按 lockfile 安装 workspace 依赖，并把 Playwright Chromium 安装到用户级缓存。

## 常用命令

```sh
pnpm dev            # 只启动 Astro，不重新构建简历
pnpm dev:full       # 先构建两份简历，再启动 Astro
pnpm build          # resume -> Astro 静态站
pnpm verify         # format、lint、unit、typecheck、build、E2E/axe
pnpm build:resume   # 只构建并验证中英文 PDF
```

生成的 PDF、LaTeX 辅助文件和 `web/dist/` 都不会提交到 Git。

## 内容结构

- `web/src/content/work/`：职业项目 MDX
- `web/src/content/interests/`：个人兴趣 MDX
- `resume/zh/resume.tex`：中文简历
- `resume/en/resume.tex`：英文简历
- `resume/shared/portfolioresume.cls`：共享 LaTeX class/style
- `specs/`：脱敏产品 spec 与实施计划

项目内容通过 schema 校验。新条目默认 `draft: true`；只有显式设为 `draft: false` 的条目才会生成列表和详情路由。翻译条目使用相同的 `translationKey`，但可以采用各自的 `slug`。

## Worktree

`.worktreeinclude` 声明了 Codex 创建 worktree 时需要复制的、已被 Git 忽略的本地配置：

- `.env.local`
- `.env.cloudflare`
- `web/.env.local`

每个新 worktree 运行一次：

```sh
pnpm setup:worktree
```

依赖会从 pnpm 的全局 content-addressable store 恢复，Playwright 复用用户级浏览器缓存；不复制 `node_modules`。普通 `git worktree` 不会自动处理 `.worktreeinclude`，需要自行复制所需的本地环境文件。

## 本地 Cloudflare 发布

所有发布命令都必须在本机显式运行。首次使用：

```sh
pnpm cf:login
pnpm cf:init
```

预览与生产 Direct Upload：

```sh
pnpm deploy:preview
pnpm deploy
```

自定义域名脚本只从本机 `.env.cloudflare` 读取 API 凭据：

```sh
cp .env.cloudflare.example .env.cloudflare
# 填写 CLOUDFLARE_ACCOUNT_ID 与 CLOUDFLARE_API_TOKEN
pnpm cf:domain:add
pnpm cf:domain:status
```

Token 仅授予 Cloudflare Pages Write。先运行 `cf:domain:add` 将 `portfolio.jimmychwang.com` 关联到 Pages 项目，再在需要时配置：

```text
CNAME portfolio portfolio-jcarlson-2026.pages.dev
```

若根域名已由同一 Cloudflare 账号管理，Pages 通常会自动维护 DNS。`portfolio-jcarlson-2026.pages.dev` 仍可访问，但 canonical、hreflang、sitemap 均固定指向正式域名。

## 设计边界

初始化版本只提供中性、响应式和可访问的内容骨架，不包含真实经历、公司信息、私人联系方式、假项目、占位插画或最终品牌视觉。详见 `specs/portfolio-initialization-spec.md`。
