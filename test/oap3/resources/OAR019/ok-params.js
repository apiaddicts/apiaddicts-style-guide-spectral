const failParams = require('./fail-params');

const document = JSON.parse(JSON.stringify(failParams));
Object.entries(document.paths).forEach(([path, item]) => {
  if (!path.startsWith('/') || !item.get) return;
  item.get.parameters = [{ $ref: '#/components/parameters/SelectParam' }, { $ref: '#/components/parameters/FieldsParam' }];
});

module.exports = document;
