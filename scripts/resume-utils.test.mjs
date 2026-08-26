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

test("assertLatexLog accepts a clean one-page build", () => {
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

test("assertLatexLog rejects a build with more than one page", () => {
  assert.throws(
    () =>
      assertLatexLog(
        "Output written on resume.pdf (2 pages, 12040 bytes).",
        "resume.pdf",
      ),
    { message: "resume.pdf must contain exactly one page; found 2" },
  );
});

test("assertLatexLog rejects multiple output summaries", () => {
  assert.throws(
    () =>
      assertLatexLog(
        [
          "Output written on resume.pdf (1 page, 6020 bytes).",
          "Output written on resume.pdf (2 pages, 12040 bytes).",
        ].join("\n"),
        "resume.pdf",
      ),
    { message: "resume.pdf must contain exactly one output summary; found 2" },
  );
});

test("assertLatexLog rejects an overfull box", () => {
  assert.throws(
    () =>
      assertLatexLog(
        [
          "Overfull \\hbox (4.0pt too wide) in paragraph at lines 10--11",
          "Output written on resume.pdf (1 page, 6020 bytes).",
        ].join("\n"),
        "resume.pdf",
      ),
    { message: "resume.pdf contains an overfull box" },
  );
});

test("assertLatexLog rejects an overfull vertical box", () => {
  assert.throws(
    () =>
      assertLatexLog(
        [
          "Overfull \\vbox (2.0pt too high) has occurred while \\output is active",
          "Output written on resume.pdf (1 page, 6020 bytes).",
        ].join("\n"),
        "resume.pdf",
      ),
    { message: "resume.pdf contains an overfull box" },
  );
});

test("assertLatexLog rejects a missing character", () => {
  assert.throws(
    () =>
      assertLatexLog(
        [
          "Missing character: There is no 漢 in font TeX Gyre Heros!",
          "Output written on resume.pdf (1 page, 6020 bytes).",
        ].join("\n"),
        "resume.pdf",
      ),
    { message: "resume.pdf contains a missing character" },
  );
});
