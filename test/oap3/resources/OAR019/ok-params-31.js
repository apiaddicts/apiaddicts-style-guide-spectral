const failParams31 = require('./fail-params-31');

const document = JSON.parse(JSON.stringify(failParams31));
const select = { $ref: '#/components/parameters/SelectParam' };
const fields = { $ref: '#/components/parameters/FieldsParam' };
Object.entries(document.paths).forEach(([path, item]) => {
  if (!path.startsWith('/') || !item.get) return;
  item.get.parameters = [select, fields];
});
document.components.parameters.SelectParam.schema.type = ['string', 'null'];
document.components.pathItems.CatalogCollection.get.parameters = [select, fields];

module.exports = document;
