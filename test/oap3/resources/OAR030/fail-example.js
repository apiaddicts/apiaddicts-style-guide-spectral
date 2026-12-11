const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Management API', version: '2.1.0' },
  servers: [{ url: 'https://api.orders.example.com/v2' }],
  paths: {
    '/orders': { get: { operationId: 'listOrders', responses: ok } },
    '/statuses': { get: { operationId: 'listOrderStatuses', responses: ok } },
    '/status/details': { get: { operationId: 'getStatusDetails', responses: ok } },
    '/Status': { get: { operationId: 'getStatusUppercase', responses: ok } },
    '/status/': { get: { operationId: 'getStatusTrailingSlash', responses: ok } },
    '/internal/status': { get: { operationId: 'getInternalStatus', responses: ok } },
    '/orders/{status}': {
      get: { operationId: 'listOrdersByStatus', parameters: [{ name: 'status', in: 'path', required: true, schema: { type: 'string' } }], responses: ok },
    },
  },
};
