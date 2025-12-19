/* eslint-disable no-console */

const fs = require('fs');
const path = require('path');

function chmodIfExists(filePath, mode) {
  try {
    if (fs.existsSync(filePath)) {
      fs.chmodSync(filePath, mode);
    }
  } catch (err) {
    // Best-effort: on some platforms/filesystems chmod may not be supported.
    console.warn(`[zeus-pm] Warning: failed to chmod ${filePath}: ${err?.message ?? err}`);
  }
}

function ensureShebang(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      return;
    }

    const content = fs.readFileSync(filePath, 'utf8');
    if (content.startsWith('#!')) {
      return;
    }

    fs.writeFileSync(filePath, `#!/usr/bin/env node\n${content}`, 'utf8');
  } catch (err) {
    console.warn(`[zeus-pm] Warning: failed to ensure shebang for ${filePath}: ${err?.message ?? err}`);
  }
}

function main() {
  const projectRoot = path.resolve(__dirname, '..');
  const distDir = path.join(projectRoot, 'dist');
  const cliEntry = path.join(distDir, 'cli', 'index.js');

  ensureShebang(cliEntry);
  chmodIfExists(distDir, 0o755);
  chmodIfExists(path.join(distDir, 'cli'), 0o755);
  chmodIfExists(cliEntry, 0o755);
}

main();
