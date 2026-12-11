const header = { schema: { type: 'string' } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Desk API', version: '2.3.0' },
  servers: [{ url: 'https://api.orderdesk.example.com/order-desk/v2' }],
  paths: {
    '/orders': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-Trace-ID': header } }, '206': { description: 'Documented', headers: { 'X-Trace-ID': header } }, '404': { description: 'Documented', headers: { 'X-Trace-ID': header } }, 'default': { description: 'Documented', headers: { 'X-Trace-ID': header } } } },
      post: { responses: { '201': { description: 'Documented', headers: { 'X-Trace-ID': header } }, '204': { description: 'Documented', headers: { 'X-Trace-ID': header } }, '2XX': { description: 'Documented', headers: { 'X-Trace-ID': header } } } },
    },
    '/status': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-Trace-ID': header } } } },
    },
    '/status/details': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-Trace-ID': header } } } },
    },
    '/statuses': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-Trace-ID': header } } } },
    },
    '/internal/status': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-Trace-ID': header } } } },
    },
  },
  components: { responses: { NotFound: { description: 'Not found', headers: { 'X-Trace-ID': header } } } },
};
