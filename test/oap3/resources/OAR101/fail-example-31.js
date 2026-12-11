module.exports = {
  openapi: '3.1.0',
  info: { title: 'Merchant Payouts API', version: '2.0.0' },
  servers: [
    { url: 'https://domain.com/hello/payouts' },
    { url: 'https://domain.com/payouts/v2' },
  ],
  paths: {
    '/payouts': { $ref: '#/components/pathItems/Payouts' },
  },
  webhooks: {
    payoutSent: { post: { servers: [{ url: 'https://hooks.example.com/partners/v1' }], responses: { 204: { description: 'Acknowledged' } } } },
  },
  components: {
    pathItems: {
      Payouts: {
        servers: [{ url: 'https://domain.com/internal/payouts' }],
        get: { responses: { 200: { description: 'Payouts', content: { 'application/json': { schema: { type: ['array', 'null'] } } } } } },
      },
    },
  },
};
