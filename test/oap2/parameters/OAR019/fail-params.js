const query = (name) => ({ name, in: 'query', required: false, type: 'string', maxLength: 200 });
const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };
const get = (parameters) => ({ get: { ...(parameters ? { parameters } : {}), responses: ok } });

module.exports = {
  swagger: '2.0',
  info: { title: 'Retail Catalog API', version: '2.3.0' },
  host: 'api.retail.example.com',
  basePath: '/catalog/v2',
  schemes: ['https'],
  produces: ['application/json'],
  paths: {
    '/products': get([query('$filter')]),
    '/products/archive': get(),
    '/products/{productId}': get([{ name: 'productId', in: 'path', required: true, type: 'string' }]),
    '/examples': get([query('$expand')]),
    '/examples/{exampleId}/items': get(),
    '/status': get(),
    '/statuses': get(),
    '/health/live': get(),
    '/me': get(),
    '/reports/ping': get(),
    '/categories': get([query('$select')]),
    '/brands': get([query('$fields')]),
    '/stores': { parameters: [query('$select'), query('$fields')], get: { responses: ok } },
    '/suppliers': get([{ $ref: '#/parameters/SelectParam' }, { $ref: '#/parameters/FieldsParam' }]),
    '/warehouses': get([{ name: '$select', in: 'header', type: 'string' }]),
    '/promotions': { post: { responses: { 201: { description: 'Created' } } } },
    '/api/v1/products': get(),
    'x-internal-routes': get(),
  },
  parameters: {
    SelectParam: query('$select'),
    FieldsParam: query('$fields'),
  },
};
