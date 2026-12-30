module.exports = {
  swagger: '2.0',
  info: { title: 'Orders API', version: '1.0.0' },
  paths: {
    '/orders': {
      get: {
        parameters: [
          { $ref: '#/parameters/sortField' },
          { name: 'created_after', in: 'query', type: 'string', format: 'date' },
          { name: '$start', in: 'query', type: 'integer' },
          { name: 'X-Request-Id', in: 'header', type: 'string' },
        ],
        responses: { 200: { description: 'Ok', schema: { $ref: '#/definitions/order-list' } } },
      },
      post: {
        parameters: [{ name: 'body', in: 'body', schema: { $ref: '#/definitions/purchase_order' } }],
        responses: { 201: { description: 'Created' } },
      },
    },
    '/orders/{order_id}': {
      parameters: [{ name: 'order_id', in: 'path', required: true, type: 'string' }],
      get: { responses: { 200: { description: 'Ok', schema: { $ref: '#/definitions/purchase_order' } } } },
    },
  },
  parameters: { sortField: { name: 'sort_field', in: 'query', type: 'string' } },
  definitions: {
    purchase_order: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        delivery_address: { type: 'object', properties: { zip_code: { type: 'string' } } },
        lines: { type: 'array', items: { $ref: '#/definitions/orderLine' } },
      },
    },
    orderLine: { type: 'object', properties: { quantity: { type: 'integer' } } },
    'order-list': {
      allOf: [
        { type: 'object', properties: { total: { type: 'integer' } } },
        { type: 'object', properties: { order_items: { type: 'array', items: { $ref: '#/definitions/purchase_order' } } } },
      ],
    },
  },
};
