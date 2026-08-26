# Bilingual Engineering Resume Implementation Plan

## Summary

Replace the two placeholder LaTeX documents with independently written Chinese and English one-page engineering resumes. Extend the shared class into an ATS-friendly single-column layout, enforce a strict one-page build contract, and visually inspect both rendered PDFs.

## Implementation

1. Add RED/GREEN coverage to `scripts/resume-utils.test.mjs` and strengthen `assertLatexLog()` so only a clean, exactly one-page LaTeX log is accepted.
2. Extend `resume/shared/portfolioresume.cls` with shared header, section, entry, project, skill, and bullet-list primitives. Keep all personal content in the localized source files.
3. Populate `resume/zh/resume.tex` and `resume/en/resume.tex` with the approved experience, project, skill, education, contact, and AI-assisted engineering content.
4. Compile both documents with the existing pinned Docker image. Apply the spec's ordered content-reduction ladder if either file exceeds one page; do not solve overflow through unreadable typography.
5. Validate page counts and extracted text, render both pages to temporary PNG files, visually inspect them, run the complete repository verification, and commit locally without push, deploy, or merge.

## Public interfaces

The shared class provides:

```tex
\resumeheader{name}{target title}{contact line}
\resumesection{title}
\resumeentry{organization}{role}{date range}
\resumeproject{project name}{descriptor}{date range}
\resumeskills{group name}{items}
\begin{resumeitems} ... \end{resumeitems}
```

`assertLatexLog(output, filename)` continues to use its existing call shape but now requires exactly one page and rejects overfull boxes and missing characters.

## Acceptance checks

- Both PDFs compile and contain exactly one readable Letter page.
- Both files preserve the current public filenames and website paths.
- Extracted text includes the public identity, contacts, all three employers, MCR Helper, PnKU, both schools, and localized AI-assisted engineering language.
- No placeholder, achievements heading, confidential numeric placeholder, or unsupported claim appears.
- Full local verification and `git diff --check` pass before commit.
