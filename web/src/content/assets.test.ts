import { readFile, readdir } from "node:fs/promises";

import { describe, expect, it } from "vitest";

const publicDirectory = new URL("../../public/", import.meta.url);

describe("Portfolio brand assets", () => {
  it("ships the selected JW favicon and a 180px Apple touch icon", async () => {
    const favicon = await readFile(
      new URL("favicon.svg", publicDirectory),
      "utf8",
    );
    const appleTouchIcon = await readFile(
      new URL("apple-touch-icon.png", publicDirectory),
    );

    expect(favicon).toContain('viewBox="0 0 256 256"');
    expect(favicon).toContain("#235c49");
    expect(favicon).toContain("#f7f6f2");
    expect(appleTouchIcon.subarray(1, 4).toString("ascii")).toBe("PNG");
    expect(appleTouchIcon.readUInt32BE(16)).toBe(180);
    expect(appleTouchIcon.readUInt32BE(20)).toBe(180);
  });
});

const assetDirectory = new URL(
  "../../public/assets/work/tiktok/",
  import.meta.url,
);

const expectedWebpDimensions = {
  "tt-agency-lead-management.webp": [1840, 1366],
  "tt-agency-live-commission.webp": [1280, 889],
  "tt-live-app-showcase.webp": [326, 712],
  "tt-live-manager.webp": [1280, 720],
} as const;

function getLossyWebpDimensions(file: Buffer): [number, number] {
  expect(file.subarray(0, 4).toString("ascii")).toBe("RIFF");
  expect(file.subarray(8, 12).toString("ascii")).toBe("WEBP");
  expect(file.subarray(12, 16).toString("ascii")).toBe("VP8 ");
  expect(file.subarray(23, 26)).toEqual(Buffer.from([0x9d, 0x01, 0x2a]));

  return [file.readUInt16LE(26) & 0x3fff, file.readUInt16LE(28) & 0x3fff];
}

describe("TikTok portfolio assets", () => {
  it("ships exactly four decodable WebP screenshots with no PNG sources", async () => {
    const filenames = await readdir(assetDirectory);
    const webpFilenames = filenames.filter((filename) =>
      filename.endsWith(".webp"),
    );

    expect(filenames.filter((filename) => filename.endsWith(".png"))).toEqual(
      [],
    );
    expect(webpFilenames.toSorted()).toEqual(
      Object.keys(expectedWebpDimensions).toSorted(),
    );

    for (const [filename, dimensions] of Object.entries(
      expectedWebpDimensions,
    )) {
      const file = await readFile(new URL(filename, assetDirectory));

      expect(file.byteLength).toBeGreaterThan(0);
      expect(getLossyWebpDimensions(file)).toEqual(dimensions);
    }
  });
});

const interestAssetDirectories = {
  scoremj: {
    "scoremj-site.webp": [580, 912],
    "scoremj-pro-ama-finals.webp": [2030, 1144],
  },
  "mcr-helper": {
    "mcr-game-record.webp": [1080, 2219],
    "mcr-calculator.webp": [1884, 1422],
  },
  "meow-hunter": {
    "meow-hunter-whiteboard.webp": [854, 367],
  },
  pnku: {
    "pnku3-home.webp": [2400, 1428],
    "pnku3-interactive-puzzle.webp": [1634, 1368],
  },
} as const;

describe("Interest project assets", () => {
  it("ships only the approved, decodable WebP screenshots", async () => {
    for (const [directory, expectedAssets] of Object.entries(
      interestAssetDirectories,
    )) {
      const assetDirectory = new URL(
        `../../public/assets/interests/${directory}/`,
        import.meta.url,
      );
      const filenames = await readdir(assetDirectory);

      expect(
        filenames.filter((filename) => /\.(?:png|jpe?g)$/i.test(filename)),
      ).toEqual([]);
      expect(filenames.toSorted()).toEqual(
        Object.keys(expectedAssets).toSorted(),
      );

      for (const [filename, dimensions] of Object.entries(expectedAssets)) {
        const file = await readFile(new URL(filename, assetDirectory));

        expect(file.byteLength).toBeGreaterThan(0);
        expect(getLossyWebpDimensions(file)).toEqual(dimensions);
      }
    }
  });
});
