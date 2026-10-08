# Resume sources

The Chinese and English resumes share `shared/portfolioresume.cls` and compile with XeLaTeX inside the pinned TeX Live container. Run `pnpm build:resume` from the repository root; generated PDFs are validated and copied into the website's static resume directory.

Both documents use an ATS-friendly, single-column Letter layout and are required to compile to exactly one page without overfull boxes or missing glyphs. The localized source files share the same public facts but use independently written Chinese and English copy.

The Chinese document enables the `spacious` class option for increased line, bullet, and section spacing with the portfolio's dark-green accent. The English document retains the default compact layout. Spacing values live in `shared/portfolioresume.cls`; validate the one-page output after changing them.
