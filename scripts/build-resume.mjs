import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { assertLatexLog, assertValidPdf } from "./resume-utils.mjs";

const TEXLIVE_IMAGE =
  "texlive/texlive@sha256:8957c916b8160049f89c24d362a6d86c09d8a04095acde37e88404c4afed85b4";
const repositoryRoot = fileURLToPath(new URL("..", import.meta.url));
const resumeRoot = path.join(repositoryRoot, "resume");
const buildRoot = path.join(resumeRoot, "build");
const staticRoot = path.join(
  repositoryRoot,
  "web",
  "public",
  "assets",
  "resume",
);

const documents = [
  { locale: "zh", source: "zh/resume.tex", output: "resume-zh.pdf" },
  { locale: "en", source: "en/resume.tex", output: "resume-en.pdf" },
];

rmSync(buildRoot, { recursive: true, force: true });
mkdirSync(buildRoot, { recursive: true });
mkdirSync(staticRoot, { recursive: true });

for (const document of documents) {
  const outputDirectory = `build/${document.locale}`;
  const dockerArgs = [
    "run",
    "--rm",
    "--volume",
    `${repositoryRoot}:/workspace`,
    "--workdir",
    "/workspace/resume",
    "--env",
    "TEXINPUTS=/workspace/resume/shared//:",
    TEXLIVE_IMAGE,
    "latexmk",
    "-xelatex",
    "-file-line-error",
    "-halt-on-error",
    "-interaction=nonstopmode",
    `-outdir=${outputDirectory}`,
    document.source,
  ];
  const result = spawnSync("docker", dockerArgs, { stdio: "inherit" });

  if (result.error) {
    throw new Error(`Unable to start Docker: ${result.error.message}`, {
      cause: result.error,
    });
  }

  if (result.status !== 0) {
    throw new Error(`XeLaTeX failed for ${document.source}`);
  }

  const compiledPath = path.join(buildRoot, document.locale, "resume.pdf");
  const output = readFileSync(compiledPath);
  assertValidPdf(output, document.output);
  const latexLog = readFileSync(
    path.join(buildRoot, document.locale, "resume.log"),
    "utf8",
  );
  assertLatexLog(latexLog, document.output);
  copyFileSync(compiledPath, path.join(staticRoot, document.output));
}

console.log(
  `Generated ${documents.map(({ output }) => output).join(" and ")}.`,
);
