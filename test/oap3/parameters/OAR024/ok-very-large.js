const failVeryLarge = require('./fail-very-large');

module.exports = (version, size) => {
  const document = failVeryLarge(version, size);
  const complete = failVeryLarge(version, 1).paths['/warehouse/stock/s0'].get.parameters;
  Object.entries(document.paths).forEach(([key, item]) => {
    if (!key.endsWith('}')) item.get.parameters = complete;
  });
  return document;
};
