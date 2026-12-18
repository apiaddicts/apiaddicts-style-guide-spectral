const query = (name) => ({ name, in: 'query', required: false, schema: { type: 'string', maxLength: 200 } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };
const get = (parameters) => ({ get: { ...(parameters ? { parameters } : {}), responses: ok } });

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Retail Catalog API', version: '2.3.0' },
  servers: [{ url: 'https://api.retail.example.com/catalog/v2' }],
  paths: {
    '/products': get([query('$filter')]),
    '/products/archive': get(),
    '/products/{productId}': get(),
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
    '/suppliers': get([{ $ref: '#/components/parameters/SelectParam' }, { $ref: '#/components/parameters/FieldsParam' }]),
    '/warehouses': get([{ name: '$select', in: 'header', schema: { type: 'string' } }]),
    '/promotions': { post: { responses: { 201: { description: 'Created' } } } },
    '/api/v1/products': get(),
    'x-internal-routes': get(),
  },
  components: {
    parameters: {
      SelectParam: query('$select'),
      FieldsParam: query('$fields'),
    },
  },
};
