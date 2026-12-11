module.exports = {
  openapi: '3.1.0',
  info: { title: 'Toll Payments API', version: '2.1.0' },
  servers: [
    { url: 'https://payments.tolls.example.com/api-tolls/v2' },
    { url: 'https://api.apiquality.io/api-tolls/v2' },
    { url: 'tolls.apiquality.io/api-tolls/v2', description: 'Host without scheme is read as a relative path' },
  ],
  paths: {
    '/payments': { $ref: '#/components/pathItems/Payments' },
  },
  webhooks: {
    paymentSettled: { post: { servers: [{ url: 'https://hooks.example.com' }], responses: { 204: { description: 'Acknowledged' } } } },
  },
  components: {
    pathItems: {
      Payments: {
        servers: [{ url: 'https://payments.example.com' }],
        get: { responses: { 200: { description: 'Payments', content: { 'application/json': { schema: { type: ['array', 'null'] } } } } } },
      },
    },
  },
};
