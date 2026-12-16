const failParams = require('./fail-params');

const document = JSON.parse(JSON.stringify(failParams));
Object.entries(document.paths).forEach(([path, item]) => {
  if (!path.startsWith('/') || !item.get) return;
  item.get.parameters = [...(item.get.parameters || []).filter((p) => p.in === 'path'), { $ref: '#/parameters/SelectParam' }, { $ref: '#/parameters/FieldsParam' }];
});

module.exports = document;
