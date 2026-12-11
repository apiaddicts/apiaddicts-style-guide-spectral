const failVeryLarge = require('./fail-very-large');

module.exports = (version, size) => {
  const document = failVeryLarge(version, size);
  Object.entries(document.paths).filter(([key]) => key !== '/status').forEach(([, item]) => {
    const operation = Object.values(item)[0];
    operation.responses = { '200': { description: 'Ok' }, ...operation.responses };
  });
  return document;
};
