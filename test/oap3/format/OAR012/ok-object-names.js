module.exports = (openapi) => ({
  openapi,
  info: { title: 'Orders API', version: '1.0.0' },
  paths: {
    '/orders': {
      get: {
        parameters: [
          { $ref: '#/components/parameters/sortField' },
          { name: 'createdAfter', in: 'query', schema: { type: 'string', format: 'date' } },
          { name: '$start', in: 'query', schema: { type: 'integer' } },
          { name: 'X-Request-Id', in: 'header', schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Ok', content: { 'application/json': { schema: { $ref: '#/components/schemas/OrderList' } } } } },
      },
      post: {
        requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/PurchaseOrder' } } } },
        responses: { 201: { description: 'Created' } },
        callbacks: {
          statusChanged: {
            '{$request.body#/callbackUrl}': {
              post: {
                requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { newStatus: { type: 'string' } } } } } },
                responses: { 204: { description: 'Received' } },
              },
            },
          },
        },
      },
      ...(openapi.startsWith('3.2') && {
        query: {
          parameters: [{ name: 'searchText', in: 'query', schema: { type: 'string' } }],
          responses: { 200: { description: 'Ok', content: { 'application/jsonl': { itemSchema: { $ref: '#/components/schemas/PurchaseOrder' } } } } },
        },
        additionalOperations: {
          COPY: { parameters: [{ name: 'targetFolder', in: 'query', schema: { type: 'string' } }], responses: { 204: { description: 'Copied' } } },
        },
      }),
    },
    '/orders/{orderId}': {
      parameters: [{ name: 'orderId', in: 'path', required: true, schema: { type: 'string' } }],
      get: { responses: { 200: { description: 'Ok', content: { 'application/json': { schema: { $ref: '#/components/schemas/PurchaseOrder' } } } } } },
    },
  },
  ...(!openapi.startsWith('3.0') && {
    webhooks: {
      stockAlert: {
        post: {
          requestBody: { content: { 'application/json': { schema: { type: ['object', 'null'], properties: { alertLevel: { type: ['string', 'null'] } } } } } },
          responses: { 204: { description: 'Received' } },
        },
      },
    },
  }),
  components: {
    parameters: { sortField: { name: 'sortField', in: 'query', schema: { type: 'string' } } },
    schemas: {
      PurchaseOrder: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          deliveryAddress: { type: 'object', properties: { zipCode: { type: 'string' } } },
          lines: { type: 'array', items: { $ref: '#/components/schemas/OrderLine' } },
        },
      },
      OrderLine: { type: 'object', properties: { quantity: { type: 'integer' } } },
      OrderList: {
        allOf: [
          { type: 'object', properties: { total: { type: 'integer' } } },
          { type: 'object', properties: { orderItems: { type: 'array', items: { $ref: '#/components/schemas/PurchaseOrder' } } } },
        ],
      },
    },
  },
});
