#!/usr/bin/env node

import { spawn } from "child_process";
import path from "path";

const scriptPath = path.resolve(import.meta.dirname, "./check-packages.ts");

const childProcess = spawn(
  "npx",
  ["tsx", scriptPath, ...process.argv.slice(2)],
  {
    stdio: "inherit",
  }
);

childProcess.on("exit", (code) => {
  process.exit(code);
});
