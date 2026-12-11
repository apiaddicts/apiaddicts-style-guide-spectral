const header = { schema: { type: 'string' } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Desk API', version: '2.3.0' },
  servers: [{ url: 'https://api.orderdesk.example.com/order-desk/v2' }],
  paths: {
    '/orders': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-API-Key': header } }, '206': { description: 'Documented', headers: { 'X-API-Key': header } }, '404': { description: 'Documented', headers: { 'X-API-Key': header } }, 'default': { description: 'Documented', headers: { 'X-API-Key': header } } } },
      post: { responses: { '201': { description: 'Documented', headers: { 'X-API-Key': header } }, '204': { description: 'Documented', headers: { 'X-API-Key': header } }, '2XX': { description: 'Documented', headers: { 'X-API-Key': header } } } },
    },
    '/status': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-API-Key': header } } } },
    },
    '/status/details': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-API-Key': header } } } },
    },
    '/statuses': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-API-Key': header } } } },
    },
    '/internal/status': {
      get: { responses: { '200': { description: 'Documented', headers: { 'X-API-Key': header } } } },
    },
  },
  components: { responses: { NotFound: { description: 'Not found', headers: { 'X-API-Key': header } } } },
};
