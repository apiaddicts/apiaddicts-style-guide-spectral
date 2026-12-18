const header = { type: 'string' };

module.exports = {
  swagger: '2.0',
  info: { title: 'Order Desk API', version: '2.3.0' },
  host: 'api.orderdesk.example.com',
  basePath: '/order-desk/v2',
  paths: {
    '/orders': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-Trace-ID': header, 'x-request-id': header } }, '206': { description: 'Documented', headers: { 'X-Trace-ID': header, 'X-Powered-By': header } }, '404': { $ref: '#/responses/NotFound' }, 'default': { description: 'Documented', headers: {  } } } },
      post: { responses: { '201': { description: 'Documented', headers: { 'X-Trace-ID': header } }, '204': { description: 'No headers' }, '2XX': { description: 'Documented', headers: { 'X-Powered-By': header } } } },
    },
    '/status': {
      get: { responses: { '200': { description: 'No headers' } } },
    },
    '/status/details': {
      get: { responses: { '200': { description: 'No headers' } } },
    },
    '/statuses': {
      get: { responses: { '200': { description: 'Documented', headers: { 'x-request-id': header } } } },
    },
    '/internal/status': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-Trace-ID': header } } } },
    },
  },
  responses: { NotFound: { description: 'Not found' } },
};
