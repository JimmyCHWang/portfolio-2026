# TikTok Shop LIVE E-Commerce App Case Study Specification

## Status

Approved design. Awaiting implementation planning.

## Goal

Publish a bilingual professional case study about frontend work on TikTok Shop's LIVE e-commerce experience. The case study covers the broader App + PC product model while focusing personal ownership on ReactLynx App development and the US App auction launch.

## Public metadata

| Field        | Chinese                                                                                                                                                            | English                                                                                                                                                                                                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Title        | TikTok Shop 直播电商 App                                                                                                                                           | TikTok Shop LIVE E-Commerce App                                                                                                                                                                                                                                                            |
| Summary      | 面向主播与助播团队的跨平台直播电商工具，支持直播商品管理及互动玩法；重点参与 TikTok App 端研发，并在美国市场的直播拍卖项目中负责商品管理框架扩展与已成交拍品体验。 | A cross-platform LIVE e-commerce tool for hosts and their operations teams, supporting product management and interactive selling experiences. Focused primarily on TikTok App development, including the product-management framework and sold-item experience for the US auction launch. |
| Organization | TikTok / 字节跳动                                                                                                                                                  | TikTok / ByteDance                                                                                                                                                                                                                                                                         |
| Role         | 前端工程师                                                                                                                                                         | Frontend Engineer                                                                                                                                                                                                                                                                          |

Both entries use:

- `translationKey: tiktok-shop-live-ecommerce-app`
- `slug: tiktok-shop-live-ecommerce-app`
- `startedAt: 2025-08`
- `endedAt: 2026-06`
- `featured: true`
- `draft: false`
- `confidential: true`
- No `coverImage`

Tags:

- ReactLynx
- TypeScript
- Zustand
- React Context
- Cross-platform

Official link:

- [TikTok Shop LIVE Auction](https://seller-us.tiktok.com/university/essay?knowledge_id=8427133325330222)

## Content structure

### 1. LIVE e-commerce product context

- TikTok Shop LIVE connects products, creators, and viewers through real-time selling.
- The operating users are hosts and assistants from their operations teams who support the broadcast.
- Before a session, the team prepares products in the LIVE shopping bag. During the session, hosts present products and can use interactive selling mechanics such as coupons, flash sales, and auctions.
- Hosts can operate through TikTok App surfaces and the PC-based Live Manager. This App + PC model is product context, not a claim that every feature was personally delivered on both platforms.

### 2. Scope and ownership

- The broader LIVE business work spans August 2025 through June 2026.
- Work included both App and Web surfaces, with most personal focus on App development.
- The featured auction project covers January through March 2026 and launched in the US in March 2026.
- The PC auction experience had already been delivered by other team members in the second half of 2025. Do not attribute that delivery to the author.
- The App auction project involved coordination across LIVE, seller, payment, and other teams. The LIVE team included approximately three frontend and three backend engineers.
- Personal responsibility covered the existing App product-management framework extension, integration of the three product lists, and the sold-auction-item and order-status experience.
- Another frontend engineer owned the active auction-product list and in-auction state handling.
- The two frontend engineers collaborated on event-notification integration and consumed different business events for their respective modules.

Use this concise ownership statement:

> 负责 App 端商品管理框架扩展与已成交拍品模块，并与团队协作完成拍卖业务接入。

> Owned the App product-management framework extension and sold-item module, collaborating with the team to integrate the auction experience.

Do not describe the author as independently owning the complete auction App or its PC counterpart.

### 3. Low-risk extension of an established module

- The existing LIVE product-management module had evolved over several years and supported a business-critical workflow.
- The project did not have a safe window for a broad refactor. The implementation therefore extended the existing architecture with a low-risk, incremental approach.
- Do not publish the approximate line count of the legacy main file or characterize the existing codebase disparagingly.
- The longer-term migration to a newer architecture was a future team direction, not an outcome of this project.

The App product-management surface gained three manually selected tabs:

1. Regular products
2. Auction products
3. Sold auction items

The lists remain relatively independent. Switching tabs requests the destination list again and displays an explicit loading state until current data is available. Do not claim retention of scroll position, pagination data, filters, or other per-tab UI state.

### 4. Sold-item experience and data refresh

The sold-item list shows information relevant to the host's in-session operations, including:

- Final sale price
- Pending-payment state
- Paid state
- Cancelled-payment state

This information helps a host understand post-auction fulfillment progress and interact appropriately with the winning viewer. Payment processing and order-system ownership remain outside the author's scope.

Data flow:

```text
Switch to Sold items tab
→ Request the latest order data
→ Show final price and payment state

Remain on another tab
→ Receive an order-state-change event from the backend
→ Treat the relevant frontend data as stale
→ Request current state from the server
→ Update the sold-item list
```

The server query result is the source of truth; event delivery signals that data changed rather than supplying the final UI state. The author and another frontend engineer jointly integrated the notification mechanism, then handled the events belonging to their respective modules.

### 5. Technology

Publicly name:

- ReactLynx
- TypeScript
- Zustand
- React Context

ReactLynx provided a React-style development model for native-rendered TikTok App surfaces across iOS and Android. Do not expose internal bridge APIs, event names, services, repositories, component libraries, build infrastructure, or deployment details.

### 6. Launch and outcome

- The App auction capability launched first in the US in March 2026.
- The initial rollout focused on categories suited to real-time bidding, including pre-owned luxury goods and trading cards.
- Early business feedback was positive, and the launch added a competitive real-time bidding experience to TikTok Shop LIVE.
- Do not claim that the product exceeded or matched a named competitor.
- Adoption, transaction volume, GMV, conversion, and other numerical business results are confidential and must not enter the repository.

## Official-document usage

The official TikTok Shop LIVE Auction article may support only stable public product context:

- LIVE Auction enables real-time bidding during a LIVE session.
- Auction workflows are available through PC and App surfaces.
- On App, operators can navigate to sold items and view auction sales in an order-oriented view.

The article is dated after the author's March 2026 launch. Do not attribute later-documented functionality—including Video Receipt, Surprise Set, current eligibility thresholds, or other evolving behavior—to this project without separate confirmation.

## Image strategy

Use both existing images in the project-overview section as product-context illustrations:

| Asset                                           | Dimensions | Role                                            |
| ----------------------------------------------- | ---------- | ----------------------------------------------- |
| `/assets/work/tiktok/tt-live-app-showcase.webp` | 326 × 712  | TikTok App LIVE Shop product-management surface |
| `/assets/work/tiktok/tt-live-manager.webp`      | 1280 × 720 | Live Manager PC control surface                 |

Requirements:

- The images are not auction screenshots and must not appear inside the auction implementation sections.
- Present them together to explain the App + PC product model.
- On wide screens, use a balanced two-column composition that accommodates the portrait App image and landscape Web image. Stack them vertically on mobile.
- Localized captions must state that the images illustrate the overall product surfaces rather than the auction feature.
- The Web caption must not imply that the author delivered the PC auction experience.
- Include localized alt text, intrinsic dimensions, `loading="lazy"`, and `decoding="async"`.
- Link each image to its WebP original in a new tab.
- Do not add a cover image, lightbox, image dependency, or client hydration.

## Routes and rendering

Publish:

- `/work/tiktok-shop-live-ecommerce-app/`
- `/en/work/tiktok-shop-live-ecommerce-app/`

Reuse the existing Astro work Content Collection, localized project cards, detail template, confidentiality notice, canonical metadata, alternate-language routing, and prose styling. No schema, selector, route-component, or public prop change is required.

The new localized entries increase the expected static-page count from 11 to 13.

## Validation requirements

### Content tests

- Both localized MDX files exist and pass `workSchema`.
- Metadata, dates, tags, confidentiality, official HTTPS link, and absence of `coverImage` match this specification.
- Chinese and English content remain strictly separated.
- The body covers App + PC context, ownership boundaries, the January–March 2026 auction project, three-list model, low-risk integration, event-driven refresh, and US launch.
- The body does not attribute PC auction delivery or the entire App auction project to the author.
- Both approved WebP assets appear only as product-context figures.

### Browser tests

- Chinese and English home pages and work lists show the new featured card.
- Both detail routes render localized content, confidentiality notice, official link, canonical URL, and correct language switch.
- Both images expose localized alt text, captions, intrinsic dimensions, and links to their originals.
- The 375 px viewport has no horizontal overflow and stacks the product-context figures vertically.
- Both localized detail routes have no serious or critical axe violations.
- The production build generates 13 static pages.

## Confidentiality boundaries

- Do not publish internal system or project names beyond publicly documented product names.
- Do not publish repositories, services, event identifiers, bridge APIs, deployment infrastructure, or private component names.
- Do not publish real adoption, transaction, conversion, GMV, or revenue figures.
- Do not claim ownership of PC auction delivery, active-auction state handling, viewer-side bidding, payment processing, or post-handoff work.
- Do not use the two context screenshots as evidence of the auction UI.
