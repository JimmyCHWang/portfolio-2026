\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{portfolioresume}[2026/08/27 ATS-friendly bilingual resume class]

\newif\ifresumespacious
\DeclareOption{spacious}{\resumespacioustrue}
\ProcessOptions\relax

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

\setmainfont[
  Ligatures={NoCommon,TeX},
  Extension=.otf,
  UprightFont=*-regular,
  BoldFont=*-bold,
  ItalicFont=*-italic,
  BoldItalicFont=*-bolditalic
]{texgyreheros}
\setCJKmainfont[BoldFont=FandolHei-Bold.otf]{FandolHei-Regular.otf}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\newcommand{\resumeheadergap}{-5pt}
\newcommand{\resumesummarygap}{-5pt}
\newcommand{\resumesectiongap}{4pt}
\newcommand{\resumerulegap}{3pt}
\newcommand{\resumeentrygap}{-1pt}
\newcommand{\resumeitemgap}{1pt}
\newcommand{\resumelistgap}{1pt}
\newcommand{\resumeafterlistgap}{1pt}
\newcommand{\resumeskillgap}{1pt}
\ifresumespacious
  \linespread{1.04}
  \renewcommand{\resumeheadergap}{-3pt}
  \renewcommand{\resumesummarygap}{-3pt}
  \renewcommand{\resumesectiongap}{7pt}
  \renewcommand{\resumerulegap}{4pt}
  \renewcommand{\resumeentrygap}{-0.5pt}
  \renewcommand{\resumeitemgap}{2pt}
  \renewcommand{\resumelistgap}{2pt}
  \renewcommand{\resumeafterlistgap}{3pt}
  \renewcommand{\resumeskillgap}{2pt}
\else
  \linespread{0.96}
\fi
\hyphenpenalty=10000
\exhyphenpenalty=10000
\emergencystretch=1em

\definecolor{ResumeAccent}{HTML}{1F5D89}
\definecolor{ResumeText}{HTML}{202833}
\definecolor{ResumeMuted}{HTML}{52606D}
\ifresumespacious
  \definecolor{ResumeAccent}{HTML}{235C49}
\fi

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
  \vspace{\resumeheadergap}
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
  \vspace{\resumesummarygap}
}

\newcommand{\resumesection}[1]{%
  \vspace{\resumesectiongap}%
  {\large\bfseries\color{ResumeAccent}#1}\par
  \vspace{1pt}%
  {\color{ResumeAccent}\hrule height 0.6pt}%
  \vspace{\resumerulegap}%
}

\newcommand{\resumeentry}[3]{%
  \textbf{#1}\hfill{\small\color{ResumeMuted}#3}\par
  \vspace{\resumeentrygap}%
  {\small\color{ResumeMuted}#2}\par
  \vspace{\resumeentrygap}%
}

\newcommand{\resumeproject}[3]{%
  \textbf{#1}\hfill{\small\color{ResumeMuted}#3}\par
  \vspace{\resumeentrygap}%
  {\small\color{ResumeMuted}#2}\par
  \vspace{\resumeentrygap}%
}

\newenvironment{resumeitems}{%
  \begin{itemize}[
    leftmargin=1.15em,
    label=\textbullet,
    itemsep=\resumeitemgap,
    parsep=0pt,
    topsep=\resumelistgap,
    partopsep=0pt
  ]
  \small
}{%
  \end{itemize}
  \vspace{\resumeafterlistgap}
}

\newcommand{\resumeskills}[2]{%
  {\small\textbf{#1:} #2}\par
  \vspace{\resumeskillgap}%
}

\newcommand{\resumeplaceholder}[2]{%
  \begin{center}
    {\Large\bfseries #1}\par
    \vspace{0.75em}
    {\color{ResumeMuted}#2}\par
  \end{center}
}
