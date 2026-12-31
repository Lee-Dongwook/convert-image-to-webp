import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import imageminWebp from "imagemin-webp";
import sharp from "sharp";
import api from "../dist/index.js";

async function tempFolder(t) {
  const folder = await mkdtemp(join(tmpdir(), "webp-quality-"));
  t.after(() => rm(folder, { recursive: true, force: true }));
  return folder;
}

test("both WebP entry points honor quality and default to 75", async (t) => {
  const folder = await tempFolder(t);
  const nested = join(folder, "photos[1]");
  await mkdir(nested);
  const input = join(nested, "sample.png");
  const output = join(nested, "webp", "sample.webp");
  const pixels = Buffer.from(
    Array.from({ length: 64 * 64 * 3 }, (_, i) => i % 251)
  );
  const png = await sharp(pixels, {
    raw: { width: 64, height: 64, channels: 3 },
  })
    .png()
    .toBuffer();
  await writeFile(input, png);

  const standard = await imageminWebp({ quality: 75 })(png);
  const high = await imageminWebp({ quality: 90 })(png);
  assert.notDeepEqual(standard, high);
  for (const convert of [
    (...args) => api.optimizeImages([input], "webp", ...args),
    (...args) => api.optimizeFolder(folder, "webp", ...args),
  ]) {
    await convert();
    assert.deepEqual(await readFile(output), standard);
    await rm(output);
    await convert({ quality: 90 });
    assert.deepEqual(await readFile(output), high);
    await rm(output);
    await convert({});
    assert.deepEqual(await readFile(output), standard);
    await rm(output);
  }
  assert.deepEqual(await readFile(input), png);
  const [results] = await api.optimizeImages([input], "sharp", { quality: 0 });
  assert.equal(results.length, 1);
  assert.equal((await sharp(results[0].data).metadata()).format, "png");
});

test("invalid WebP quality is rejected even with no images", async (t) => {
  for (const quality of [-1, 0, 101, NaN, Infinity]) {
    await assert.rejects(
      api.optimizeImages([], "webp", { quality }),
      RangeError
    );
  }
  const folder = await tempFolder(t);
  await assert.rejects(
    api.optimizeFolder(folder, "webp", { quality: 0 }),
    RangeError
  );
});
