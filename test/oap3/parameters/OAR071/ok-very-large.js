const failVeryLarge = require('./fail-very-large');

module.exports = (version, size) => {
  const document = failVeryLarge(version, size);
  const complete = failVeryLarge(version, 1).paths['/catalog/products/p0'].get.parameters;
  Object.values(document.paths).forEach((item) => {
    item.get.parameters = complete;
  });
  return document;
};
