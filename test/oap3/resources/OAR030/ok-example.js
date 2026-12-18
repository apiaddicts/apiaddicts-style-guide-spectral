const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Management API', version: '2.1.0' },
  servers: [{ url: 'https://api.orders.example.com/v2' }],
  paths: {
    '/orders': { get: { operationId: 'listOrders', responses: ok }, post: { operationId: 'createOrder', responses: { 201: { description: 'Created' } } } },
    '/orders/{orderId}': {
      parameters: [{ name: 'orderId', in: 'path', required: true, schema: { type: 'string' } }],
      get: { operationId: 'getOrder', responses: ok },
      delete: { operationId: 'cancelOrder', responses: { 204: { description: 'Cancelled' } } },
    },
    '/status': {
      summary: 'Service health',
      get: { operationId: 'getStatus', security: [], responses: ok },
      head: { operationId: 'headStatus', security: [], responses: { 200: { description: 'Ok' } } },
    },
    '/status/details': { get: { operationId: 'getStatusDetails', responses: ok } },
  },
};
