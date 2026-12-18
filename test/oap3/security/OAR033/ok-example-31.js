const header = (name, required) => ({ name, in: 'header', schema: { type: ['string', 'null'] }, ...(required ? { required: true } : {}) });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: ['object', 'null'] } } } } };

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Lab Results API', version: '2.0.0' },
  servers: [{ url: 'https://api.labs.example.com/results/v2' }],
  paths: {
    '/samples': { get: { parameters: [{ $ref: '#/components/parameters/TenantHeader' }], responses: ok } },
    '/results': { $ref: '#/components/pathItems/Results' },
  },
  webhooks: {
    resultReady: { post: { parameters: [header('Authorization')], responses: ok } },
  },
  components: {
    parameters: {
      TenantHeader: { $ref: '#/components/parameters/TenantHeaderBase' },
      TenantHeaderBase: header('x-tenant-id', true),
    },
    pathItems: {
      Results: { parameters: [header('x-request-id')], get: { responses: ok } },
      Unused: { get: { parameters: [header('Accept')], responses: ok } },
    },
  },
};
