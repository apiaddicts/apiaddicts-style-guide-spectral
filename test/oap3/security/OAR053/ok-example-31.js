const header = { schema: { type: ['string', 'null'] } };
const body = { 'application/json': { schema: { type: ['object', 'null'] } } };

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Payments Hub API', version: '1.4.0' },
  servers: [{ url: 'https://api.payments.example.com/v1' }],
  paths: {
    '/payments': {
      get: { responses: { 200: { description: 'Payments', headers: { 'X-Trace-ID': header }, content: body }, 404: { $ref: '#/components/responses/NotFound' } } },
      post: { responses: { 201: { description: 'Created', headers: { 'X-Trace-ID': header } }, 204: { description: 'Excluded by default' } } },
    },
    '/payments/{paymentId}': { $ref: '#/components/pathItems/Payment' },
    '/refunds': { get: { responses: { 200: { description: 'Refunds', headers: { 'X-Trace-ID': header } }, 'x-note': { description: 'Extension keys are not responses' } } } },
    '/status': { get: { responses: { 200: { description: 'Excluded by default' } } } },
    '/status/health': { get: { responses: { 200: { description: 'Below an excluded path' } } } },
    'x-internal-routes': { get: { responses: { 200: { description: 'Extension keys are not paths' } } } },
  },
  webhooks: {
    paymentSettled: { post: { responses: { 200: { description: 'Webhooks are not checked' } } } },
  },
  components: {
    responses: { NotFound: { headers: { 'X-Trace-ID': header }, description: 'Not found' } },
    pathItems: {
      Payment: { $ref: '#/components/pathItems/PaymentBase' },
      PaymentBase: { get: { responses: { 200: { headers: { 'X-Trace-ID': header }, description: 'Payment', content: body } } } },
      Unused: { get: { responses: { 200: { description: 'Unreferenced path items are not checked' } } } },
    },
  },
};
