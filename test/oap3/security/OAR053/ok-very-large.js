const failVeryLarge = require('./fail-very-large');

module.exports = (version, size) => {
  const document = failVeryLarge(version, size);
  Object.values(document.paths).forEach((item) => {
    item.get.responses[200].headers = { 'X-Trace-ID': version === '2.0' ? { type: 'string' } : { schema: { type: 'string' } } };
  });
  return document;
};
