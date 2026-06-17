const { spawnSync } = require('child_process');

const args = [
  'playwright',
  'test',
  '--headed',
  '--workers=1',
  '--project=chromium',
];

if (process.env.PW_SLOW_MO) {
  console.log(`Running in visual mode with ${process.env.PW_SLOW_MO}ms slowMo`);
}

const result = spawnSync('npx', args, {
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    PW_SLOW_MO: process.env.PW_SLOW_MO || '250',
  },
});

process.exit(result.status ?? 1);
