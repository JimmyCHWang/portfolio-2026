import assert from "node:assert/strict";
import test from "node:test";

import { assertLatexLog, assertValidPdf } from "./resume-utils.mjs";

test("assertValidPdf accepts output with a PDF header", () => {
  const pdf = Buffer.from("%PDF-1.7\ncompressed object stream\n%%EOF");

  assert.doesNotThrow(() => assertValidPdf(pdf, "resume.pdf"));
});

test("assertValidPdf rejects non-PDF output", () => {
  assert.throws(() => assertValidPdf(Buffer.from("not a pdf"), "resume.pdf"), {
    message: "resume.pdf is not a PDF file",
  });
});

test("assertLatexLog accepts at least one reported page", () => {
  assert.doesNotThrow(() =>
    assertLatexLog(
      "Output written on resume.pdf (1 page, 6020 bytes).",
      "resume.pdf",
    ),
  );
});

test("assertLatexLog rejects a build with no reported page", () => {
  assert.throws(() => assertLatexLog("No pages of output.", "resume.pdf"), {
    message: "resume.pdf does not contain a page",
  });
});
