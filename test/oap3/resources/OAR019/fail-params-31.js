const failParams = require('./fail-params');

const ok = { 200: { description: 'Ok' } };

const document = JSON.parse(JSON.stringify(failParams));
document.openapi = '3.1.1';
document.info.title = 'Retail Catalog API 3.1';
document.paths['/categories'].get.parameters[0].schema.type = ['string', 'null'];
document.paths['/catalogs'] = { $ref: '#/components/pathItems/CatalogCollection' };
document.components.pathItems = {
  CatalogCollection: { get: { parameters: [{ name: '$filter', in: 'query', schema: { type: ['string', 'null'] } }], responses: ok } },
};
document.webhooks = {
  productUpdated: { get: { responses: ok }, post: { responses: ok } },
};

module.exports = document;
