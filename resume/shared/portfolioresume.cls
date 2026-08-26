\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{portfolioresume}[2026/08/27 ATS-friendly bilingual resume class]

\LoadClass[10pt,letterpaper]{article}

\RequirePackage{fontspec}
\RequirePackage{xeCJK}
\RequirePackage[
  top=0.58in,
  bottom=0.58in,
  left=0.62in,
  right=0.62in
]{geometry}
\RequirePackage{xcolor}
\RequirePackage{enumitem}
\RequirePackage{hyperref}

\setmainfont[Ligatures={NoCommon,TeX}]{TeX Gyre Heros}
\setCJKmainfont{FandolHei-Regular}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\linespread{0.96}
\hyphenpenalty=10000
\exhyphenpenalty=10000
\emergencystretch=1em

\definecolor{ResumeAccent}{HTML}{1F5D89}
\definecolor{ResumeText}{HTML}{202833}
\definecolor{ResumeMuted}{HTML}{52606D}

\color{ResumeText}
\urlstyle{same}
\hypersetup{
  colorlinks=true,
  urlcolor=ResumeAccent,
  linkcolor=ResumeAccent,
  pdfcreator={XeLaTeX}
}

\newcommand{\contactsep}{%
  \enspace\textcolor{ResumeMuted}{\textbar}\enspace
}

\newcommand{\resumeheader}[3]{%
  \begin{center}
    {\fontsize{20}{22}\selectfont\bfseries #1}\par
    \vspace{1.5pt}
    {\fontsize{10.5}{12}\selectfont\color{ResumeAccent}\bfseries #2}\par
    \vspace{2pt}
    {\footnotesize #3}\par
  \end{center}
  \vspace{-5pt}
}

\newenvironment{resumesummary}{%
  \small
  \begin{quote}
    \setlength{\leftmargin}{0.15in}%
    \setlength{\rightmargin}{0.15in}%
    \raggedright
    \color{ResumeMuted}
}{%
  \end{quote}
  \vspace{-5pt}
}

\newcommand{\resumesection}[1]{%
  \vspace{4pt}%
  {\large\bfseries\color{ResumeAccent}#1}\par
  \vspace{1pt}%
  {\color{ResumeAccent}\hrule height 0.6pt}%
  \vspace{3pt}%
}

\newcommand{\resumeentry}[3]{%
  \textbf{#1}\hfill{\small\color{ResumeMuted}#3}\par
  \vspace{-1pt}%
  {\small\color{ResumeMuted}#2}\par
  \vspace{-1pt}%
}

\newcommand{\resumeproject}[3]{%
  \textbf{#1}\hfill{\small\color{ResumeMuted}#3}\par
  \vspace{-1pt}%
  {\small\color{ResumeMuted}#2}\par
  \vspace{-1pt}%
}

\newenvironment{resumeitems}{%
  \begin{itemize}[
    leftmargin=1.15em,
    label=\textbullet,
    itemsep=1pt,
    parsep=0pt,
    topsep=1pt,
    partopsep=0pt
  ]
  \small
}{%
  \end{itemize}
  \vspace{1pt}
}

\newcommand{\resumeskills}[2]{%
  {\small\textbf{#1:} #2}\par
  \vspace{1pt}%
}

\newcommand{\resumeplaceholder}[2]{%
  \begin{center}
    {\Large\bfseries #1}\par
    \vspace{0.75em}
    {\color{ResumeMuted}#2}\par
  \end{center}
}
