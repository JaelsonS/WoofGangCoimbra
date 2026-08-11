/**
 * Fixes Node DEP0176: fs.F_OK is deprecated in favor of fs.constants.F_OK.
 * Source: react-dev-utils/checkRequiredFiles.js (used by react-scripts / CRA).
 */
const fs = require("fs");
const path = require("path");

const target = path.join(
  __dirname,
  "..",
  "node_modules",
  "react-dev-utils",
  "checkRequiredFiles.js"
);

if (!fs.existsSync(target)) {
  process.exit(0);
}

const before = fs.readFileSync(target, "utf8");
const after = before.replace(
  /fs\.accessSync\(filePath,\s*fs\.F_OK\)/g,
  "fs.accessSync(filePath, fs.constants.F_OK)"
);

if (before !== after) {
  fs.writeFileSync(target, after);
  console.log("[postinstall] Patched react-dev-utils (fs.constants.F_OK)");
}
