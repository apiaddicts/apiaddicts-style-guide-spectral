const query = (name) => ({ name, in: 'query', type: 'integer' });
const pathParam = (name) => ({ name, in: 'path', required: true, type: 'string' });
const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Order Management API', version: '2.3.0' },
  host: 'api.orders.example.com',
  basePath: '/orders/v2',
  parameters: { TotalParam: query('$total') },
  paths: {
    '/orders': {
      get: { parameters: [query('$start'), query('$limit')], responses: ok },
      post: { responses: ok },
    },
    '/orders/{orderId}': { get: { parameters: [pathParam('orderId')], responses: ok } },
    '/customers': { get: { responses: ok } },
    '/customers/{customerId}/invoices': {
      parameters: [{ $ref: '#/parameters/TotalParam' }],
      get: { parameters: [pathParam('customerId')], responses: ok },
    },
    '/shipping/rates': { get: { parameters: [{ name: '$total', in: 'header', type: 'integer' }, query('$start')], responses: ok } },
    '/status': { get: { responses: ok } },
    '/me/orders': { get: { responses: ok } },
    'x-internal-routes': { get: { responses: ok } },
  },
};
