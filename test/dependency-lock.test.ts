import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { test } from "node:test";

const root = resolve(import.meta.dirname, "..");
const patched = [8, 0, 2] as const;

type Lock = { packages: Record<string, { version?: string }> };

function atLeast(version: string | undefined, minimum: readonly number[]): boolean {
  const parts = (version ?? "").split("-")[0].split(".").map(Number);
  for (let index = 0; index < minimum.length; index += 1) {
    const part = parts[index] ?? 0;
    if (part !== minimum[index]) return part > minimum[index];
  }
  return true;
}

test("every node-tar in the lock is at least the patched 8.0.2", async () => {
  const lock = JSON.parse(await readFile(join(root, "package-lock.json"), "utf8")) as Lock;
  const entries = Object.entries(lock.packages).filter(([path]) =>
    /(^|\/)node_modules\/tar$/u.test(path)
  );

  assert.ok(entries.length > 0, "the lock must contain node-tar");
  for (const [path, entry] of entries) {
    assert.ok(
      atLeast(entry.version, patched),
      `${path} is ${entry.version}; node-tar before ${patched.join(".")} has high advisories`
    );
  }
});

test("package.json overrides node-tar for the OpenSpec pin", async () => {
  const manifest = JSON.parse(await readFile(join(root, "package.json"), "utf8")) as {
    overrides?: Record<string, string>;
  };

  assert.equal(manifest.overrides?.tar, "^8.0.2");
});
