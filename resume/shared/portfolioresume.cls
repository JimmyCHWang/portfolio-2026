\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{portfolioresume}[2026/08/03 Minimal bilingual resume class]

\LoadClass[10pt,letterpaper]{article}

\RequirePackage{fontspec}
\RequirePackage{xeCJK}
\RequirePackage[margin=0.75in]{geometry}
\RequirePackage{xcolor}

\setmainfont{TeX Gyre Heros}
\setCJKmainfont{FandolHei-Regular}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\definecolor{MutedText}{HTML}{5F6670}

\newcommand{\resumeplaceholder}[2]{%
  \begin{center}
    {\Large\bfseries #1}\par
    \vspace{0.75em}
    {\color{MutedText}#2}\par
  \end{center}
}
