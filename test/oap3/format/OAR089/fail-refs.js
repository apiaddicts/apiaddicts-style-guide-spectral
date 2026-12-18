const ok = { 200: { description: 'Ok' } };
const body = { content: { 'application/json': { schema: { type: 'object' } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Warehouse Orders API', version: '3.2.0' },
  servers: [{ url: 'https://api.warehouse.example.com/orders/v3' }],
  paths: {
    '/orders': { $ref: '#/x-path-templates/Orders' },
    '/v1/orders': { $ref: '#/x-path-templates/Orders' },
    '/legacy/orders': { $ref: '#/x-path-templates/LegacyOrders' },
    '/reports': { $ref: '#/x-path-templates/Reports%20v2' },
    '/files': { $ref: '#/x-path-templates/~1files~1{fileId}' },
    '/archive': { post: { $ref: '#/x-operations/archive' } },
    '/orders/bulk': {
      post: { operationId: 'bulkOrders', requestBody: { $ref: '#/components/requestBodies/loop' }, responses: ok },
      put: { operationId: 'importOrders', requestBody: { $ref: '#/components/requestBodies/missing' }, responses: ok },
      patch: { operationId: 'chainOrders', requestBody: { $ref: '#/components/requestBodies/ChainStartBody' }, responses: ok },
      delete: { operationId: 'purgeOrders', requestBody: { $ref: '#/components/requestBodies/purge~1modeBody' }, responses: ok },
    },
    '/orders/{orderId}/events': {
      post: {
        operationId: 'subscribeOrderEvents',
        responses: ok,
        callbacks: {
          statusChanged: { $ref: '#/components/callbacks/StatusEvent' },
          shipped: { '{$request.body#/shippedUrl}': { $ref: '#/x-path-templates/ShippedCallback' } },
          loop: { $ref: '#/components/callbacks/Loop' },
        },
      },
    },
  },
  'x-path-templates': {
    Orders: { post: { operationId: 'createOrder', requestBody: { $ref: '#/components/requestBodies/OrderRequest' }, responses: ok } },
    LegacyOrders: { $ref: '#/x-path-templates/Orders' },
    'Reports v2': { post: { operationId: 'createReport', requestBody: { $ref: '#/components/requestBodies/ReportRequest' }, responses: ok } },
    '/files/{fileId}': { put: { operationId: 'uploadFile', requestBody: { $ref: '#/components/requestBodies/FileUpload' }, responses: ok } },
    ShippedCallback: { post: { operationId: 'orderShipped', requestBody: { $ref: '#/components/requestBodies/ShipmentNotice' }, responses: ok } },
    Unused: { post: { operationId: 'unused', requestBody: { $ref: '#/components/requestBodies/UnusedRequest' }, responses: ok } },
  },
  'x-operations': {
    archive: { operationId: 'archiveOrders', requestBody: { $ref: '#/components/requestBodies/ArchiveRequest' }, responses: ok },
  },
  components: {
    requestBodies: {
      OrderRequest: body,
      ReportRequest: body,
      FileUpload: body,
      ShipmentNotice: body,
      ArchiveRequest: body,
      StatusPayload: body,
      UnusedRequest: body,
      loop: { $ref: '#/components/requestBodies/loop' },
      ChainStartBody: { $ref: '#/components/requestBodies/ChainMiddle' },
      ChainMiddle: { $ref: '#/components/requestBodies/ChainEndBody' },
      ChainEndBody: body,
      'purge/modeBody': { $ref: '#/components/requestBodies/purgeMode' },
      purgeMode: body,
    },
    callbacks: {
      StatusEvent: {
        '{$request.body#/statusUrl}': { post: { operationId: 'orderStatus', requestBody: { $ref: '#/components/requestBodies/StatusPayload' }, responses: ok } },
      },
      Loop: { $ref: '#/components/callbacks/Loop' },
    },
  },
};
