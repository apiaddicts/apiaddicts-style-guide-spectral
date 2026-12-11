const failParams = require('./fail-params');

const withField = (node) => {
  if (Array.isArray(node)) return node.map(withField);
  if (!node || typeof node !== 'object') return node;
  const copy = Object.fromEntries(Object.entries(node).map(([key, value]) => [key, withField(value)]));
  if (!('$ref' in copy)) copy['x-custom-example'] = 'everywhere';
  return copy;
};

module.exports = withField(failParams);
