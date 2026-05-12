'use strict';
const { execSync } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');

// Resolve playwright-core from wherever npm's global modules live on this machine
const npmGlobalRoot = execSync('npm root -g').toString().trim();
const { chromium } = require(
  path.join(npmGlobalRoot, '@playwright', 'test', 'node_modules', 'playwright-core')
);

const TIMESTAMP = Date.now();
const SCREENSHOT_PATH = path.join(os.tmpdir(), `pw-screenshot-${TIMESTAMP}.png`);

(async () => {
  const browser = await chromium.launch({
    // Playwright resolves the Chromium binary it installed automatically — no hardcoded path needed
    headless: true,
  });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();

  try {
    // === TASK-SPECIFIC CODE HERE ===

  } finally {
    await browser.close();
  }
})();
