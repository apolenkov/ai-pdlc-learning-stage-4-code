import { type ExecFileSyncOptionsWithStringEncoding, execFileSync } from "node:child_process";
import { realpathSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gitEnvironment } from "./repository-files.ts";

/**
 * Points core.hooksPath at .githooks when `root` is the top of its own Git checkout, and returns
 * whether it did. An unpacked archive has no .git, and a copy inside a larger checkout would
 * otherwise change the hooks of that checkout.
 */
export function installHooks(root: string): boolean {
  const options: ExecFileSyncOptionsWithStringEncoding = {
    cwd: root,
    env: gitEnvironment,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"]
  };
  let top: string;
  try {
    top = execFileSync("git", ["rev-parse", "--show-toplevel"], options).trim();
  } catch {
    return false;
  }
  if (realpathSync(top) !== realpathSync(root)) return false;
  execFileSync("git", ["config", "core.hooksPath", ".githooks"], options);
  return true;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const installed = installHooks(resolve(import.meta.dirname, ".."));
  console.log(
    installed
      ? "Хук pre-push включён: git будет запускать .githooks/pre-push."
      : "Это не корень git-репозитория, хуки не настроены. Проверку запускает npm run check:code."
  );
}
