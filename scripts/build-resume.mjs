import { spawnSync } from "node:child_process";
import {
  chmodSync,
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import {
  assertLatexLog,
  assertValidPdf,
  createPrivateResumeSource,
} from "./resume-utils.mjs";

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

function compileResume(source, outputDirectory, output) {
  const relativeOutputDirectory = path.relative(resumeRoot, outputDirectory);
  const dockerEnvironment = { ...process.env };
  delete dockerEnvironment.RESUME_ZH_PHONE;
  delete dockerEnvironment.RESUME_ZH_WECHAT;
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
    `-outdir=${relativeOutputDirectory}`,
    source,
  ];
  const result = spawnSync("docker", dockerArgs, {
    stdio: "inherit",
    env: dockerEnvironment,
  });

  if (result.error) {
    throw new Error(`Unable to start Docker: ${result.error.message}`, {
      cause: result.error,
    });
  }

  if (result.status !== 0) {
    throw new Error(`XeLaTeX failed for ${source}`);
  }

  const compiledPath = path.join(outputDirectory, "resume.pdf");
  assertValidPdf(readFileSync(compiledPath), output);
  const latexLog = readFileSync(
    path.join(outputDirectory, "resume.log"),
    "utf8",
  );
  assertLatexLog(latexLog, output);
  return compiledPath;
}

function buildPrivateResume() {
  const source = createPrivateResumeSource(process.env);
  mkdirSync(buildRoot, { recursive: true });
  const workDirectory = mkdtempSync(path.join(buildRoot, ".private-"));
  const privateDirectory = path.join(buildRoot, "private");
  const output = "resume-zh.pdf";

  try {
    const wrapper = path.join(workDirectory, "resume.tex");
    writeFileSync(wrapper, source, { mode: 0o600 });
    const compiledPath = compileResume(
      path.relative(resumeRoot, wrapper),
      workDirectory,
      output,
    );
    mkdirSync(privateDirectory, { recursive: true, mode: 0o700 });
    chmodSync(compiledPath, 0o600);
    renameSync(compiledPath, path.join(privateDirectory, output));
  } finally {
    rmSync(workDirectory, { recursive: true, force: true });
  }

  console.log(`Generated resume/build/private/${output}.`);
}

function buildPublicResumes() {
  mkdirSync(staticRoot, { recursive: true });

  for (const document of documents) {
    const outputDirectory = path.join(buildRoot, document.locale);
    rmSync(outputDirectory, { recursive: true, force: true });
    mkdirSync(outputDirectory, { recursive: true });
    const compiledPath = compileResume(
      document.source,
      outputDirectory,
      document.output,
    );
    copyFileSync(compiledPath, path.join(staticRoot, document.output));
  }

  console.log(
    `Generated ${documents.map(({ output }) => output).join(" and ")}.`,
  );
}

const args = process.argv.slice(2);
if (args.length === 0) {
  buildPublicResumes();
} else if (args.length === 1 && args[0] === "--private") {
  buildPrivateResume();
} else {
  throw new Error("Usage: node scripts/build-resume.mjs [--private]");
}
