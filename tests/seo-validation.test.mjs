import test from "node:test";
import assert from "node:assert/strict";
import { validateSeo, validateScript } from "../lib/seo-validation.ts";

test("SEO validation detects missing H1 and missing image alt", () => {
  const result = validateSeo({ title: "Review", description: "Description", canonical: "/home", body: "<h2>Title</h2><img src=\"/x.png\">" });
  assert.equal(result.valid, true);
  assert.ok(result.issues.some((issue) => issue.code === "heading-h1-missing"));
  assert.ok(result.issues.some((issue) => issue.code === "image-alt-missing"));
});

test("script validation blocks executable injection patterns", () => {
  const result = validateScript("<script>eval('alert(1)')</script>");
  assert.equal(result.valid, false);
  assert.ok(result.issues.some((issue) => issue.code === "script-eval"));
});
