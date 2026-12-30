module.exports = (openapi) => ({
  openapi,
  info: { title: 'Orders API', version: '1.0.0' },
  paths: {
    '/orders': {
      get: {
        parameters: [
          { $ref: '#/components/parameters/sortField' },
          { name: 'created_after', in: 'query', schema: { type: 'string', format: 'date' } },
          { name: '$start', in: 'query', schema: { type: 'integer' } },
          { name: 'X-Request-Id', in: 'header', schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Ok', content: { 'application/json': { schema: { $ref: '#/components/schemas/order-list' } } } } },
      },
      post: {
        requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/purchase_order' } } } },
        responses: { 201: { description: 'Created' } },
        callbacks: {
          statusChanged: {
            '{$request.body#/callbackUrl}': {
              post: {
                requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { new_status: { type: 'string' } } } } } },
                responses: { 204: { description: 'Received' } },
              },
            },
          },
        },
      },
      ...(openapi.startsWith('3.2') && {
        query: {
          parameters: [{ name: 'search_text', in: 'query', schema: { type: 'string' } }],
          responses: { 200: { description: 'Ok', content: { 'application/jsonl': { itemSchema: { $ref: '#/components/schemas/purchase_order' } } } } },
        },
        additionalOperations: {
          COPY: { parameters: [{ name: 'target_folder', in: 'query', schema: { type: 'string' } }], responses: { 204: { description: 'Copied' } } },
        },
      }),
    },
    '/orders/{order_id}': {
      parameters: [{ name: 'order_id', in: 'path', required: true, schema: { type: 'string' } }],
      get: { responses: { 200: { description: 'Ok', content: { 'application/json': { schema: { $ref: '#/components/schemas/purchase_order' } } } } } },
    },
  },
  ...(!openapi.startsWith('3.0') && {
    webhooks: {
      stockAlert: {
        post: {
          requestBody: { content: { 'application/json': { schema: { type: ['object', 'null'], properties: { alert_level: { type: ['string', 'null'] } } } } } },
          responses: { 204: { description: 'Received' } },
        },
      },
    },
  }),
  components: {
    parameters: { sortField: { name: 'sort_field', in: 'query', schema: { type: 'string' } } },
    schemas: {
      purchase_order: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          delivery_address: { type: 'object', properties: { zip_code: { type: 'string' } } },
          lines: { type: 'array', items: { $ref: '#/components/schemas/orderLine' } },
        },
      },
      orderLine: { type: 'object', properties: { quantity: { type: 'integer' } } },
      'order-list': {
        allOf: [
          { type: 'object', properties: { total: { type: 'integer' } } },
          { type: 'object', properties: { order_items: { type: 'array', items: { $ref: '#/components/schemas/purchase_order' } } } },
        ],
      },
    },
  },
});
