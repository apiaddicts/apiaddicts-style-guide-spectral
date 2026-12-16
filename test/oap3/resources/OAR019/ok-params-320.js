const failParams320 = require('./fail-params-320');

const document = JSON.parse(JSON.stringify(failParams320));
Object.entries(document.paths).forEach(([path, item]) => {
  if (!path.startsWith('/') || !item.get) return;
  item.get.parameters = [{ $ref: '#/components/parameters/SelectParam' }, { $ref: '#/components/parameters/FieldsParam' }];
});

module.exports = document;
