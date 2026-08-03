export function assertValidPdf(buffer, filename) {
  const content = buffer.toString("latin1");

  if (!content.startsWith("%PDF-")) {
    throw new Error(`${filename} is not a PDF file`);
  }
}

export function assertLatexLog(output, filename) {
  if (!/Output written on .+\([1-9]\d* pages?,/m.test(output)) {
    throw new Error(`${filename} does not contain a page`);
  }
}
