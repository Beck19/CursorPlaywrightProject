const { spawnSync } = require('child_process');

const SUITES = {
  all: {
    description: 'Full test suite',
    args: [],
  },
  happy: {
    description: 'Happy path tests only',
    args: ['--grep', '@happy'],
  },
  unhappy: {
    description: 'Unhappy path and error handling tests only',
    args: ['--grep', '@unhappy'],
  },
  login: {
    description: 'Login page tests',
    args: ['--grep', '@login'],
  },
  inventory: {
    description: 'Inventory / storefront page tests',
    args: ['--grep', '@inventory'],
  },
  'product-detail': {
    description: 'Product detail page tests',
    args: ['--grep', '@product-detail'],
  },
  cart: {
    description: 'Cart page tests',
    args: ['--grep', '@cart'],
  },
  checkout: {
    description: 'Checkout flow tests',
    args: ['--grep', '@checkout'],
  },
  navigation: {
    description: 'Navigation and profile menu tests',
    args: ['--grep', '@navigation'],
  },
  'access-control': {
    description: 'Access control and route guard tests',
    args: ['--grep', '@access-control'],
  },
  'user-flows': {
    description: 'End-to-end user journey tests',
    args: ['--grep', '@user-flows'],
  },
};

const suiteName = process.argv[2];
const suite = SUITES[suiteName];

if (!suite) {
  console.error(`Unknown suite "${suiteName || ''}". Available suites:`);
  for (const [name, config] of Object.entries(SUITES)) {
    console.error(`  ${name.padEnd(16)} ${config.description}`);
  }
  process.exit(1);
}

const playwrightArgs = ['playwright', 'test', ...suite.args, ...process.argv.slice(3)];

console.log(`Running "${suiteName}" suite: ${suite.description}`);

const result = spawnSync('npx', playwrightArgs, {
  stdio: 'inherit',
  shell: true,
});

process.exit(result.status ?? 1);
