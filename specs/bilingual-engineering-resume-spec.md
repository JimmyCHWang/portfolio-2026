# Bilingual Engineering Resume Specification

## Goal

Produce Chinese and English one-page resumes for frontend product-engineering roles. The resumes present complex Web and App delivery as the primary professional identity and use AI-assisted engineering as a credible delivery method rather than claiming AI/ML specialization.

## Public output

- Chinese PDF: `resume-zh.pdf`
- English PDF: `resume-en.pdf`
- Both PDFs remain available from the existing website download paths.
- The website build omits private phone and WeChat details. An optional personal Chinese PDF can include them from `RESUME_ZH_PHONE` and `RESUME_ZH_WECHAT` and is generated outside the website's static directories.
- Both documents use US Letter paper, a single text column, extractable text, and ordinary hyperlinks suitable for ATS parsing.

## Content hierarchy

Each localized resume contains, in order:

1. Public name, target title, email, Portfolio, GitHub, and LinkedIn.
2. A two-line professional summary.
3. Professional experience at TikTok / ByteDance, PCI Energy Solutions, and KeyBridge Technologies.
4. Selected projects in order: Meow Hunter, Puzzle and Key Universe Website, and MCR Helper.
5. Three compact skill groups.
6. Education at Carnegie Mellon University and the University of California, Santa Cruz.

The Chinese and English versions share the same professional facts but use independently written copy appropriate to each language. The optional personal Chinese PDF is the only variant that can include a phone number and WeChat ID. Private values are supplied locally and kept out of tracked files. Exclude age, photograph, street address, GPA, work authorization, an empty achievements section, confidential metrics, and unsupported AI claims from all variants.

## Positioning and evidence

- Chinese target title: `前端产品工程师｜AI 协作开发`.
- English target title: `Frontend Engineer | AI-Assisted Product Engineering`.
- TikTok emphasizes the US LIVE Auction App delivery, the agency-management platform, and truthful use of Trae for implementation and testing support with human review, integration, and acceptance checks.
- Meow Hunter leads with use by a 15-person team at an unnamed event and shows operational ownership through scheduled backups, health checks, and isolated recovery verification.
- MCR Helper demonstrates an independently delivered bilingual product and a Codex-based specification, decomposition, TDD, review, and verification workflow.
- PnKU demonstrates collaborative full-stack contribution, event scale, and production operations.
- AI wording must not imply model training, RAG, inference-platform, or AI product experience.

## Layout constraints

- Each PDF must contain exactly one page.
- Body text must remain approximately 9.5-10pt or larger, with readable line height and approximately 0.6-0.65 inch margins.
- The layout uses one reading column without sidebars, headshots, charts, or skill meters. Small icons are allowed for contact fields and external links in the Chinese header.
- The build must reject zero-page, multi-page, overfull-box, and missing-character LaTeX output.

If a draft overflows, reduce content in this order: remove low-value skill keywords; shorten PCI and education text; combine KeyBridge bullets; shorten summaries and technology lists; only then reduce body size to approximately 9.5pt. TikTok delivery evidence, TikTok AI usage, the MCR Agent workflow, and PnKU scale and operations must remain.

## Verification

- Unit tests cover the exact-one-page and clean-log contract.
- Docker and XeLaTeX compile both eligible public PDFs and the optional personal Chinese PDF when requested.
- `pdfinfo` confirms one page per output.
- `pdftotext -layout` confirms key identity, contact, employer, project, education, and AI terms are extractable.
- Poppler-rendered page images receive visual inspection for clipping, overlap, wrapping, glyph, alignment, and legibility problems.
- Repository verification remains local; this work does not add CI, push, deploy, or merge the branch.
