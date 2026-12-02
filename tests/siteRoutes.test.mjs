import assert from "node:assert/strict";
import test from "node:test";
import { pageFromPath, pagePaths, pages } from "../src/siteRoutes.ts";

test("each public page has a stable route and resolves back to itself", () => {
  for (const page of pages) assert.equal(pageFromPath(pagePaths[page]), page);
});

test("trailing slashes and the legacy music path resolve consistently", () => {
  assert.equal(pageFromPath("/shop/"), "Shop");
  assert.equal(pageFromPath("/music"), "Sound/Music");
  assert.equal(pageFromPath("/"), "Home");
});

test("unknown public paths fall back to the homepage", () => {
  assert.equal(pageFromPath("/not-a-section"), "Home");
});

test("the route list covers all seven public sections", () => {
  assert.equal(pages.length, 7);
  assert.deepEqual(new Set(pages), new Set(["Home", "Shop", "Events", "Sound/Music", "Artists", "About", "New Wave"]));
});
