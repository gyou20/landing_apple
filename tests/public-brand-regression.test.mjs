import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("public metadata no longer contains starter brand identifiers", async () => {
  const paths = ["app/layout.tsx", "app/home/page.tsx", "app/contact/page.tsx", "app/vlog/page.tsx", "app/site-content.ts"];
  const contents = await Promise.all(paths.map((path) => readFile(new URL(`../${path}`, import.meta.url), "utf8")));
  const publicText = contents.join("\n");
  assert.equal(/Aether One|Aether OS|aether\.studio/i.test(publicText), false);
  assert.equal(/오컴데이터|Occamdata/i.test(publicText), false);
});
