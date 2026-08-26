# Bilingual Engineering Resume Specification

## Goal

Produce Chinese and English one-page resumes for frontend product-engineering roles. The resumes present complex Web and App delivery as the primary professional identity and use AI-assisted engineering as a credible delivery method rather than claiming AI/ML specialization.

## Public output

- Chinese PDF: `resume-zh.pdf`
- English PDF: `resume-en.pdf`
- Both PDFs remain available from the existing website download paths.
- Both documents use US Letter paper, a single text column, extractable text, and ordinary hyperlinks suitable for ATS parsing.

## Content hierarchy

Each localized resume contains, in order:

1. Public name, target title, email, Portfolio, GitHub, and LinkedIn.
2. A two-line professional summary.
3. Professional experience at TikTok / ByteDance, PCI Energy Solutions, and KeyBridge Technologies.
4. Selected projects: MCR Helper and Puzzle and Key Universe Website.
5. Three compact skill groups.
6. Education at Carnegie Mellon University and the University of California, Santa Cruz.

The Chinese and English versions share the same facts but use independently written copy appropriate to each language. Neither resume includes age, photograph, phone number, street address, GPA, work authorization, an empty achievements section, confidential metrics, or unsupported AI claims.

## Positioning and evidence

- Chinese target title: `前端产品工程师｜AI 协作开发`.
- English target title: `Frontend Engineer | AI-Assisted Product Engineering`.
- TikTok emphasizes the US LIVE Auction App delivery, the agency-management platform, and truthful use of Trae for implementation and testing support with human review, integration, and acceptance checks.
- MCR Helper demonstrates an independently delivered bilingual product and a Codex-based specification, decomposition, TDD, review, and verification workflow.
- PnKU demonstrates collaborative full-stack contribution, event scale, and production operations.
- AI wording must not imply model training, RAG, inference-platform, or AI product experience.

## Layout constraints

- Each PDF must contain exactly one page.
- Body text must remain approximately 9.5-10pt or larger, with readable line height and approximately 0.6-0.65 inch margins.
- The layout must not use sidebars, icons, headshots, charts, skill meters, or multi-column reading order.
- The build must reject zero-page, multi-page, overfull-box, and missing-character LaTeX output.

If a draft overflows, reduce content in this order: remove low-value skill keywords; shorten PCI and education text; combine KeyBridge bullets; shorten summaries and technology lists; only then reduce body size to approximately 9.5pt. TikTok delivery evidence, TikTok AI usage, the MCR Agent workflow, and PnKU scale and operations must remain.

## Verification

- Unit tests cover the exact-one-page and clean-log contract.
- Docker and XeLaTeX compile both localized documents.
- `pdfinfo` confirms one page per output.
- `pdftotext -layout` confirms key identity, contact, employer, project, education, and AI terms are extractable.
- Poppler-rendered page images receive visual inspection for clipping, overlap, wrapping, glyph, alignment, and legibility problems.
- Repository verification remains local; this work does not add CI, push, deploy, or merge the branch.
