const query = (name) => ({ name, in: 'query', type: 'string' });
const pathParam = (name) => ({ name, in: 'path', required: true, type: 'string' });
const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Inventory Search API', version: '1.2.0' },
  host: 'api.inventory.example.com',
  basePath: '/inventory/v1',
  parameters: { Param1: query('param1') },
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
      parameters: [{ $ref: '#/parameters/Param1' }],
      get: { parameters: [query('param2'), query('param3')], responses: ok },
    },
    '/status': { get: { parameters: [query('param1'), query('param2'), query('param3')], responses: ok } },
    'x-internal-routes': { get: { responses: ok } },
  },
};
