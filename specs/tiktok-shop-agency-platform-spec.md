# TikTok Shop Agency Platform Case Study Specification

## Status

Approved for implementation.

## Goal

Publish a bilingual professional case study about frontend work on the TikTok Shop Partner Center agency platform. The case study highlights two US launches—LIVE Commission and Creator Lead Management—and the region-aware frontend architecture used to isolate market-specific business rules.

## Public metadata

| Field        | Chinese                                                                                    | English                                                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title        | TikTok Shop 机构业务管理平台                                                               | TikTok Shop Agency Management Platform                                                                                                                |
| Summary      | 面向 TikTok Shop 电商机构的 Web 管理平台，覆盖直播佣金协议、达人线索管理及多地区业务规则。 | A web management platform for TikTok Shop agencies, covering LIVE commission agreements, creator lead management, and region-specific business rules. |
| Organization | TikTok / 字节跳动                                                                          | TikTok / ByteDance                                                                                                                                    |
| Role         | 前端工程师                                                                                 | Frontend Engineer                                                                                                                                     |

Both entries use:

- `translationKey: tiktok-shop-agency-platform`
- `slug: tiktok-shop-agency-platform`
- `startedAt: 2024-11`
- `endedAt: 2025-08`
- `featured: true`
- `draft: false`
- `confidential: true`
- No `coverImage`

Tags:

- React
- TypeScript
- React Context
- Arco Design
- Regional Architecture

Official links:

- [CAP Agency LIVE Commission (US)](https://partner.tiktokshop.com/docv2/page/6797b00f23ae4b030c8df132)
- [Creator Lead Management (US)](https://partner.tiktokshop.com/docv2/page/67eb982ea15973047e1d633e)

## Content structure

### Project overview

Explain the relationship between sellers, creators, Creator Agency Partners (CAP), affiliate partners (TAP), and the TikTok Shop Partner Center. Keep this background concise and frame TTSPC as the Web management platform used by agencies.

### Scope and ownership

- Agency business work spans November 2024 through August 2025.
- The frontend used React, TypeScript, React Context, an internal component library based on Arco Design, and ByteDance's internal frontend development and deployment infrastructure.
- The author owned most form behavior, table filtering, permission control, and primary page interactions.
- Do not publish internal platform, repository, service, or component names.

### LIVE Commission

- Developed in December 2024 and launched in the US in January 2025.
- Extended an existing product area; do not describe it as a greenfield or solely owned project.
- Cover commission agreements differentiated across short video, showcase, and LIVE, including agreement updates, creator confirmation, and result review.
- Display `/assets/work/tiktok/tt-agency-live-commission.webp` in a linked, responsive figure.

### Creator Lead Management

- Developed from February through March 2025 and launched in the US at the end of March 2025.
- The author independently owned the frontend from requirements follow-up through implementation, integration, and launch.
- Cover lead acquisition through promotion codes, authorized creator information and LIVE performance, search and filtering, status tags, notes, messaging, and linking invitations.
- Display `/assets/work/tiktok/tt-agency-lead-management.webp` in a linked, responsive figure.

### Region-aware business rules

- One account can manage multiple markets, and the frontend selects rules for the market currently being managed.
- Shared behavior belongs in a common layer; US, EU, and South America differences belong in isolated regional modules.
- Credit the author with the US launches and extensible frontend architecture only. EU and South America adaptations continued after handoff.

### Outcome

Render the redacted metrics as literal asterisks, escaped in MDX:

- LIVE Commission reached approximately `***` agencies, representing approximately `**%` of US agencies.
- Within seven days, Creator Lead Management provided approximately `*****` leads to dozens of leading agencies, supported approximately `****` new creator-agency links, and recorded a `**%` conversion rate.

Do not add revenue, GMV, long-term adoption, performance, or other unconfirmed metrics.

## Asset policy

The TikTok asset directory must contain WebP files only. Convert the two LIVE App screenshots before deleting all PNG files. The current agency case references only the two agency WebP screenshots; the two LIVE App WebP files are reserved for the next case study.

Every case-study figure must include localized alt text and caption, intrinsic width and height, `loading="lazy"`, and `decoding="async"`. Link each screenshot to its original WebP in a new tab. Do not add a lightbox, image dependency, or client hydration.

## Confidentiality boundaries

- Real metric values must never enter the repository.
- Do not expose internal code, system names, repositories, services, APIs, or deployment details.
- Do not claim direct ownership of post-handoff EU or South America delivery.
- The approved screenshots contain demonstration data and may be published.
