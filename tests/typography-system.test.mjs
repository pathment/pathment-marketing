import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (file) => readFileSync(join(root, file), "utf8");
const files = ["app", "components", "lib"].flatMap((dir) =>
  readdirSync(join(root, dir), { recursive: true }).map((name) => join(dir, String(name))),
);
const offenders = (ext, pattern) => files.filter((file) => ext.test(file) && pattern.test(read(file)));

test("Geist is loaded once, from the official package", () => {
  assert.match(read("lib/fonts.ts"), /geist\/font\/sans/);
  assert.match(read("app/layout.tsx"), /className=\{fontVariables\}/);
  assert.deepEqual(offenders(/\.tsx?$/, /next\/font\//), []);
});

test("components use the type scale, never a one-off size or a second font", () => {
  assert.deepEqual(offenders(/\.tsx$/, /text-\[(?:[\d.]+(?:px|rem)|clamp)|\bfont-(?:serif|display)\b/), []);
});

test("stylesheets take their fonts from the tokens", () => {
  assert.deepEqual(offenders(/\.css$/, /font-family:(?!\s*(?:var\(--font-|inherit))/), []);
});
