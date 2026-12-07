# Resume sources

The Chinese and English resumes share `shared/portfolioresume.cls` and compile with XeLaTeX inside the pinned TeX Live container. Run `pnpm build:resume` from the repository root; generated PDFs are validated and copied into the website's static resume directory.

To build a personal Chinese PDF, set either or both values in the ignored `.env.resume.local` file or export them in your shell.

```dotenv
RESUME_ZH_PHONE="+1 202 555 0100"
RESUME_ZH_WECHAT="example_wechat_id"
```

Run `pnpm build:resume:private` to generate `resume/build/private/resume-zh.pdf`. The build reads the values in Node and supplies them to XeLaTeX in a temporary wrapper. The public builds use the source files directly and omit these details even when the environment variables are set.

Both documents use an ATS-friendly, single-column Letter layout and are required to compile to exactly one page without overfull boxes or missing glyphs. The localized source files share the same public facts but use independently written Chinese and English copy.

The Chinese document enables the `spacious` class option for increased line, bullet, and section spacing with the portfolio's dark-green accent. The English document retains the default compact layout. Spacing values live in `shared/portfolioresume.cls`; validate the one-page output after changing them.
