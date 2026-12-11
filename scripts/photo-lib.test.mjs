import { test } from "node:test";
import assert from "node:assert/strict";
import { targetWidths, captionFromFilename, slugify, naturalSort, orientationOf, orientedSize } from "./photo-lib.mjs";

test("targetWidths never upscales and caps at 2560", () => {
  assert.deepEqual(targetWidths(6000), [480, 800, 1200, 1600, 2000, 2560]);
  assert.deepEqual(targetWidths(2560), [480, 800, 1200, 1600, 2000, 2560]);
  assert.deepEqual(targetWidths(1000), [480, 800, 1000]);
  assert.deepEqual(targetWidths(300), [300]);
  assert.deepEqual(targetWidths(800), [480, 800]);
});

test("captionFromFilename strips the ordering number", () => {
  assert.equal(captionFromFilename("03-amalfi_coast-terrace"), "Amalfi coast terrace");
  assert.equal(captionFromFilename("12 Rooftop bar"), "Rooftop bar");
  assert.equal(captionFromFilename("007"), "");
});

test("slugify makes web-safe names", () => {
  assert.equal(slugify("Caffè Sant'Eustachio 01"), "caffe-sant-eustachio-01");
  assert.equal(slugify("***"), "photo");
});

test("naturalSort orders numbers like a person would", () => {
  assert.deepEqual(naturalSort(["10-a.jpg", "2-b.jpg", "1-c.jpg"]), ["1-c.jpg", "2-b.jpg", "10-a.jpg"]);
});

test("orientation and EXIF rotation", () => {
  assert.equal(orientationOf(3000, 2000), "landscape");
  assert.equal(orientationOf(2000, 2500), "portrait");
  assert.equal(orientationOf(2000, 2000), "square");
  assert.deepEqual(orientedSize(3000, 2000, 6), { width: 2000, height: 3000 });
  assert.deepEqual(orientedSize(3000, 2000, 1), { width: 3000, height: 2000 });
});
