import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const cacheDirectory = join(
  projectRoot,
  "node_modules",
  ".cache",
  "portfolio-dev",
);
const lockFile = join(cacheDirectory, "server.lock");
const owner = String(process.pid);

mkdirSync(cacheDirectory, { recursive: true });

// Next 15 shares generated files across ports; allow one dev server per checkout.
while (true) {
  try {
    writeFileSync(lockFile, owner, { flag: "wx", mode: 0o600 });
    break;
  } catch (error) {
    if (error.code !== "EEXIST") throw error;

    let existingOwner;
    try {
      existingOwner = readFileSync(lockFile, "utf8");
    } catch (readError) {
      if (readError.code === "ENOENT") continue;
      throw readError;
    }

    const existingPid = Number(existingOwner);
    let running = true;
    if (Number.isInteger(existingPid) && existingPid > 0) {
      try {
        process.kill(existingPid, 0);
      } catch (signalError) {
        if (signalError.code === "ESRCH") running = false;
        else if (signalError.code !== "EPERM") throw signalError;
      }
    }

    if (running) {
      console.log(
        "A development server is already running or starting for this project.",
      );
      console.log(
        "Use the existing preview, or stop it before running npm run dev again.",
      );
      process.exit(0);
    }

    // Recover a lock left behind by a terminated launcher.
    try {
      if (readFileSync(lockFile, "utf8") === existingOwner)
        unlinkSync(lockFile);
    } catch (staleError) {
      if (staleError.code !== "ENOENT") throw staleError;
    }
  }
}

function releaseLock() {
  try {
    if (readFileSync(lockFile, "utf8") === owner) unlinkSync(lockFile);
  } catch (error) {
    if (error.code !== "ENOENT")
      console.error("Could not release the dev server lock:", error.message);
  }
}

process.on("exit", releaseLock);

const require = createRequire(import.meta.url);
const child = spawn(
  process.execPath,
  [require.resolve("next/dist/bin/next"), "dev", ...process.argv.slice(2)],
  {
    cwd: projectRoot,
    stdio: "inherit",
  },
);

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(signal, () => child.kill(signal));
}

child.on("error", (error) => {
  console.error("Could not start the development server:", error.message);
  process.exit(1);
});
child.on("exit", (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
