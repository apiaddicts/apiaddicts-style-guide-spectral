const header = (name, required) => ({ name, in: 'header', type: 'string', ...(required ? { required: true } : {}) });
const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Order Fulfilment API', version: '3.4.0' },
  host: 'api.fulfilment.example.com',
  basePath: '/fulfilment/v3',
  paths: {
    '/orders': {
      parameters: [header('x-api-key', true)],
      get: { parameters: [header('traceId')], responses: ok },
      post: { parameters: [header('X-Debug')], responses: ok },
    },
    '/orders/{orderId}': {
      parameters: [{ name: 'orderId', in: 'path', required: true, type: 'string' }],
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
