export function assertValidPdf(buffer, filename) {
  const content = buffer.toString("latin1");

  if (!content.startsWith("%PDF-")) {
    throw new Error(`${filename} is not a PDF file`);
  }
}

export function assertLatexLog(output, filename) {
  const pageMatches = [
    ...output.matchAll(/Output written on .+\(([1-9]\d*) pages?,/gm),
  ];

  if (pageMatches.length === 0) {
    throw new Error(`${filename} does not contain a page`);
  }

  if (pageMatches.length !== 1) {
    throw new Error(
      `${filename} must contain exactly one output summary; found ${pageMatches.length}`,
    );
  }

  const pageCount = Number(pageMatches[0][1]);

  if (pageCount !== 1) {
    throw new Error(
      `${filename} must contain exactly one page; found ${pageCount}`,
    );
  }

  if (/Overfull \\[hv]box/.test(output)) {
    throw new Error(`${filename} contains an overfull box`);
  }

  if (/Missing character:/.test(output)) {
    throw new Error(`${filename} contains a missing character`);
  }
}
