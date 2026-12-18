module.exports = {
  openapi: '3.1.0',
  info: { title: 'Pension Plans API', version: '2.0.0' },
  servers: [
    { url: 'https://api.example.com/api-pensions/v2' },
    { url: 'https://api.example.com/retail/api-pensions/v2' },
  ],
  paths: {
    '/plans': { $ref: '#/components/pathItems/Plans' },
  },
  webhooks: {
    planClosed: { post: { servers: [{ url: 'https://hooks.example.com/a/b/c/d' }], responses: { 204: { description: 'Acknowledged' } } } },
  },
  components: {
    pathItems: {
      Plans: {
        servers: [{ url: 'https://api.example.com/x/y/z/plans' }],
        get: { responses: { 200: { description: 'Plans', content: { 'application/json': { schema: { type: ['array', 'null'] } } } } } },
      },
    },
  },
};
