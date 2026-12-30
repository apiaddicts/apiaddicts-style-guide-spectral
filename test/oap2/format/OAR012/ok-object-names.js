module.exports = {
  swagger: '2.0',
  info: { title: 'Orders API', version: '1.0.0' },
  paths: {
    '/orders': {
      get: {
        parameters: [
          { $ref: '#/parameters/sortField' },
          { name: 'createdAfter', in: 'query', type: 'string', format: 'date' },
          { name: '$start', in: 'query', type: 'integer' },
          { name: 'X-Request-Id', in: 'header', type: 'string' },
        ],
        responses: { 200: { description: 'Ok', schema: { $ref: '#/definitions/OrderList' } } },
      },
      post: {
        parameters: [{ name: 'body', in: 'body', schema: { $ref: '#/definitions/PurchaseOrder' } }],
        responses: { 201: { description: 'Created' } },
      },
    },
    '/orders/{orderId}': {
      parameters: [{ name: 'orderId', in: 'path', required: true, type: 'string' }],
      get: { responses: { 200: { description: 'Ok', schema: { $ref: '#/definitions/PurchaseOrder' } } } },
    },
  },
  parameters: { sortField: { name: 'sortField', in: 'query', type: 'string' } },
  definitions: {
    PurchaseOrder: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        deliveryAddress: { type: 'object', properties: { zipCode: { type: 'string' } } },
        lines: { type: 'array', items: { $ref: '#/definitions/OrderLine' } },
      },
    },
    OrderLine: { type: 'object', properties: { quantity: { type: 'integer' } } },
    OrderList: {
      allOf: [
        { type: 'object', properties: { total: { type: 'integer' } } },
        { type: 'object', properties: { orderItems: { type: 'array', items: { $ref: '#/definitions/PurchaseOrder' } } } },
      ],
    },
  },
};
