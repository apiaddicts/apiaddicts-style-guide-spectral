const failVeryLarge = require('./fail-very-large');

module.exports = (version, size) => {
  const document = failVeryLarge(version, size);
  document.paths['/status'] = { head: { responses: { 200: { description: 'Up' } } }, get: { responses: { 200: { description: 'Up' } } } };
  return document;
};
