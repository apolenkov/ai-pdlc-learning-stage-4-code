import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const skippedDirectories = new Set([".git", "dist", "node_modules"]);

function walk(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (skippedDirectories.has(entry.name)) return [];
    const absolute = resolve(directory, entry.name);
    return entry.isDirectory() ? walk(absolute) : [absolute];
  });
}

/**
 * Files that can reach a commit: tracked plus untracked but not ignored, so local reports such as
 * coverage/ do not fail the checks. Outside a git checkout (an unpacked archive) every file counts.
 */
export function listRepositoryFiles(root: string): string[] {
  let listed: string;
  try {
    listed = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    });
  } catch {
    return walk(root);
  }
  return listed
    .split("\0")
    .filter(Boolean)
    .map((name) => resolve(root, name))
    .filter((file) => existsSync(file));
}
