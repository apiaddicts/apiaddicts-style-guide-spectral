const header = (name, required) => ({ name, in: 'header', schema: { type: 'string' }, ...(required ? { required: true } : {}) });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Fulfilment API', version: '3.4.0' },
  servers: [{ url: 'https://api.fulfilment.example.com/fulfilment/v3' }],
  paths: {
    '/orders': {
      parameters: [header('x-api-key', true)],
      get: { parameters: [header('traceId')], responses: ok },
      post: { parameters: [header('X-Debug')], responses: ok },
    },
    '/orders/{orderId}': {
      parameters: [{ name: 'orderId', in: 'path', required: true, schema: { type: 'string' } }],
      get: { parameters: [header('x-api-key')], responses: ok },
      delete: { responses: ok },
      put: { parameters: [header('Accept')], responses: ok },
    },
    '/status': { get: { responses: ok } },
    '/status/live': { get: { responses: ok } },
    '/statuses': { get: { parameters: [header('x-api-key', true)], responses: ok } },
    '/customers': { get: { parameters: [header('X-API-KEY', true), header('dateTime')], responses: ok } },
  },
};
