const failVeryLarge = require('./fail-very-large');

const RENAMES = [[/\/sites\/me$/, '/sites/mine'], [/\/sites\/\{siteId\}$/, '/sites/{siteId}/visits']];

module.exports = (version, size) => {
  const document = failVeryLarge(version, size);
  document.paths = Object.fromEntries(Object.entries(document.paths).map(([key, item]) => {
    const renamed = RENAMES.reduce((current, [from, to]) => current.replace(from, to), key);
    Object.values(item).forEach((operation) => {
      (operation.parameters || []).forEach((parameter) => {
        if (parameter.name === 'Delete') parameter.name = 'siteId';
      });
    });
    return [renamed, item];
  }));
  return document;
};
