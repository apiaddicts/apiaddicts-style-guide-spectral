const failVeryLarge = require('./fail-very-large');

module.exports = (version, size) => {
  const document = failVeryLarge(version, size);
  Object.values(document.paths).forEach((item) => {
    delete item.parameters;
    item.get.parameters = item.get.parameters.filter((param) => param.name === 'x-request-id');
  });
  return document;
};
