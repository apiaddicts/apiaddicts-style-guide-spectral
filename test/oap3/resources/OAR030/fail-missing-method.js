const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Management API', version: '2.1.0' },
  paths: {
    '/orders': { get: { operationId: 'listOrders', responses: ok } },
    '/status': {
      summary: 'Only write operations are declared on the status endpoint',
      parameters: [{ name: 'verbose', in: 'query', schema: { type: 'boolean' } }],
      post: { operationId: 'refreshStatus', responses: ok },
      head: { operationId: 'headStatus', responses: { 200: { description: 'Ok' } } },
      'x-get': { operationId: 'notAnOperation', responses: ok },
      query: { operationId: 'queryIsNotAMethodBefore32', responses: ok },
      additionalOperations: { PURGE: { operationId: 'additionalOperationsAreNotRead', responses: ok } },
    },
    '/status/details': { get: { operationId: 'getStatusDetails', responses: ok } },
  },
};
