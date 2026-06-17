const selectors = require('../selectors/selectors.json');

/**
 * @param {string} path Dot-separated path, e.g. "login.username"
 * @param {Record<string, string>} [params] Template placeholders, e.g. { productId: "sauce-labs-backpack" }
 * @returns {string}
 */
function getSelector(path, params = {}) {
  const parts = path.split('.');
  let value = selectors;

  for (const part of parts) {
    value = value?.[part];
  }

  if (typeof value !== 'string') {
    throw new Error(`Selector not found: ${path}`);
  }

  return Object.entries(params).reduce(
    (result, [key, val]) => result.replace(`{${key}}`, val),
    value
  );
}

module.exports = { selectors, getSelector };
