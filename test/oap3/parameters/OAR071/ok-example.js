const query = (name) => ({ name, in: 'query', schema: { type: 'string' } });
const pathParam = (name) => ({ name, in: 'path', required: true, schema: { type: 'string' } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Inventory Search API', version: '1.2.0' },
  servers: [{ url: 'https://api.inventory.example.com/inventory/v1' }],
  paths: {
    '/items': {
      get: { parameters: [query('param1'), query('param2'), query('param3'), query('sort')], responses: ok },
      post: { responses: ok },
    },
    '/items/{itemId}': {
      parameters: [pathParam('itemId'), query('param1'), query('param2'), query('param3')],
      get: { responses: ok },
    },
    '/reports': {
      parameters: [{ $ref: '#/components/parameters/Param1' }],
      get: { parameters: [query('param2'), query('param3')], responses: ok },
    },
    '/status': { get: { parameters: [query('param1'), query('param2'), query('param3')], responses: ok } },
    'x-internal-routes': { get: { responses: ok } },
  },
  components: {
    parameters: { Param1: query('param1') },
  },
};
