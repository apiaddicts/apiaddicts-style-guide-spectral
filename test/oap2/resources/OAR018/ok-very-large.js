const failVeryLarge = require('./fail-very-large');

module.exports = (version, size) => {
  const document = failVeryLarge(version, size);
  Object.values(document.paths).forEach((item) => {
    delete item.put;
  });
  return document;
};
