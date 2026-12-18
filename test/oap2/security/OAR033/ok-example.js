const header = (name, required) => ({ name, in: 'header', type: 'string', ...(required ? { required: true } : {}) });
const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Pet Clinic API', version: '1.5.0' },
  host: 'api.petclinic.example.com',
  basePath: '/clinic/v1',
  parameters: { ApiKeyHeader: header('x-api-key', true) },
  paths: {
    '/pets': {
      get: { parameters: [header('x-request-id')], responses: ok },
      post: { parameters: [header('x-idempotency-key'), { name: 'body', in: 'body', schema: { type: 'object' } }], responses: ok },
      head: { parameters: [header('x-request-id')], responses: ok },
    },
    '/pets/{petId}': {
      parameters: [{ name: 'petId', in: 'path', required: true, type: 'string' }, header('x-tenant-id', true)],
      delete: { responses: ok },
      put: { parameters: [{ $ref: '#/parameters/ApiKeyHeader' }], responses: ok },
    },
    '/owners': { get: { parameters: [{ name: 'Accept', in: 'query', type: 'string' }], responses: ok } },
    'x-internal-routes': { get: { parameters: [header('Authorization')], responses: ok } },
  },
};
