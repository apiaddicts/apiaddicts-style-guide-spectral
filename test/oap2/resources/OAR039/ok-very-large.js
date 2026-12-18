const failVeryLarge = require('./fail-very-large');

module.exports = (version, size) => {
  const document = failVeryLarge(version, size);
  Object.values(document.paths).forEach((item) => {
    item.get.responses[503] = { description: 'Unavailable' };
  });
  return document;
};
