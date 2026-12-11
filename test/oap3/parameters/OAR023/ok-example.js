const query = (name) => ({ name, in: 'query', schema: { type: 'integer' } });
const pathParam = (name) => ({ name, in: 'path', required: true, schema: { type: 'string' } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Management API', version: '2.3.0' },
  servers: [{ url: 'https://api.orders.example.com/orders/v2' }],
  paths: {
    '/orders': {
      get: { parameters: [query('$start'), query('$limit'), query('$total')], responses: ok },
      post: { responses: ok },
    },
    '/orders/{orderId}': { get: { parameters: [pathParam('orderId')], responses: ok } },
    '/customers': { get: { parameters: [{ $ref: '#/components/parameters/TotalParam' }, { $ref: '#/components/parameters/StartParam' }], responses: ok } },
    '/customers/{customerId}/invoices': {
      parameters: [{ $ref: '#/components/parameters/TotalParam' }, { $ref: '#/components/parameters/StartParam' }],
      get: { parameters: [pathParam('customerId')], responses: ok },
    },
    '/shipping/rates': { get: { parameters: [query('$total'), query('$start')], responses: ok } },
    '/status': { get: { responses: ok } },
    '/me/orders': { get: { responses: ok } },
    'x-internal-routes': { get: { responses: ok } },
  },
  components: {
    parameters: { TotalParam: query('$total'), StartParam: query('$start') },
  },
};
