import { spawnSync } from "node:child_process";

const commands = [
  ["pnpm", ["install", "--frozen-lockfile"]],
  ["pnpm", ["--dir", "web", "exec", "playwright", "install", "chromium"]],
];

for (const [command, args] of commands) {
  const result = spawnSync(command, args, {
    cwd: new URL("..", import.meta.url),
    stdio: "inherit",
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
