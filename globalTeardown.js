const fs = require('fs');
const path = require('path');

/**
 * Keeps only the most recent screenshot from the test run at screenshots/latest.png.
 */
async function globalTeardown() {
  const testResultsDir = path.join(process.cwd(), 'test-results');
  const screenshotsDir = path.join(process.cwd(), 'screenshots');
  const latestScreenshot = path.join(screenshotsDir, 'latest.png');

  if (!fs.existsSync(testResultsDir)) {
    return;
  }

  /** @type {{ path: string, mtime: number }[]} */
  const screenshots = [];

  const collectPngFiles = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        collectPngFiles(fullPath);
        continue;
      }

      if (entry.name.endsWith('.png')) {
        screenshots.push({
          path: fullPath,
          mtime: fs.statSync(fullPath).mtimeMs,
        });
      }
    }
  };

  collectPngFiles(testResultsDir);

  if (screenshots.length === 0) {
    return;
  }

  screenshots.sort((a, b) => b.mtime - a.mtime);
  const newest = screenshots[0];

  fs.mkdirSync(screenshotsDir, { recursive: true });
  fs.copyFileSync(newest.path, latestScreenshot);

  for (const screenshot of screenshots) {
    fs.unlinkSync(screenshot.path);
  }
}

module.exports = globalTeardown;
