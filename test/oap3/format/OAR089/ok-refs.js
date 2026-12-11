const ok = { 200: { description: 'Ok' } };
const body = { content: { 'application/json': { schema: { type: 'object' } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Warehouse Orders API', version: '3.2.0' },
  servers: [{ url: 'https://api.warehouse.example.com/orders/v3' }],
  paths: {
    '/orders': { $ref: '#/x-path-templates/Orders' },
    '/loop': { $ref: '#/paths/~1loop' },
    '/ghost': { $ref: '#/x-path-templates/Missing' },
    '/external': { $ref: './paths/orders.yaml' },
    '/remote': { $ref: 'https://specs.warehouse.example.com/orders.yaml#/paths/~1orders' },
    '/archive': { post: { $ref: '#/x-operations/missing' }, put: { $ref: './operations/archive.yaml' } },
    '/orders/bulk': {
      post: { operationId: 'bulkOrders', requestBody: { $ref: '#/components/requestBodies/OrderAliasBody' }, responses: ok },
      put: { operationId: 'importOrders', requestBody: { $ref: '#OrderBody' }, responses: ok },
      patch: { operationId: 'patchOrders', requestBody: { $ref: '#/x-request-bodies/DraftBody' }, responses: ok },
    },
    '/orders/{orderId}/events': {
      post: {
        operationId: 'subscribeOrderEvents',
        responses: ok,
        callbacks: {
          loop: { $ref: '#/components/callbacks/Loop' },
          ghost: { $ref: '#/components/callbacks/Missing' },
          external: { $ref: './callbacks/status.yaml' },
          dangling: { '{$request.body#/url}': { $ref: '#/x-path-templates/Missing' } },
        },
      },
    },
  },
  'x-path-templates': {
    Orders: { post: { operationId: 'createOrder', requestBody: { $ref: '#/components/requestBodies/OrderBody' }, responses: ok } },
    Unused: { post: { operationId: 'unused', requestBody: { $ref: '#/components/requestBodies/UnusedRequest' }, responses: ok } },
  },
  'x-request-bodies': { DraftBody: body, Stale: { $ref: '#/components/requestBodies/StaleRequest' } },
  components: {
    requestBodies: {
      OrderBody: body,
      OrderAliasBody: { $ref: '#/components/requestBodies/OrderBody' },
      UnusedRequest: body,
      StaleRequest: body,
    },
    callbacks: { Loop: { $ref: '#/components/callbacks/Loop' } },
  },
};
