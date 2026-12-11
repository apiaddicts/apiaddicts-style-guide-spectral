const header = (name, required) => ({ name, in: 'header', schema: { type: 'string' }, ...(required ? { required: true } : {}) });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Pet Clinic API', version: '1.5.0' },
  servers: [{ url: 'https://api.petclinic.example.com/clinic/v1' }],
  paths: {
    '/pets': {
      get: { parameters: [header('x-request-id'), header('Accept')], responses: ok },
      post: { parameters: [header('content-type')], requestBody: { content: { 'application/json': { schema: { type: 'object' } } } }, responses: ok },
      head: { parameters: [header('ACCEPT')], responses: ok },
    },
    '/pets/{petId}': {
      parameters: [{ name: 'petId', in: 'path', required: true, schema: { type: 'string' } }, header('Authorization', true)],
      delete: { responses: ok },
      put: { parameters: [{ $ref: '#/components/parameters/AcceptHeader' }], responses: ok },
    },
    '/owners': { get: { parameters: [{ name: 'Accept', in: 'query', schema: { type: 'string' } }], responses: ok } },
    'x-internal-routes': { get: { parameters: [header('Authorization')], responses: ok } },
  },
  components: {
    parameters: { AcceptHeader: header('Accept') },
  },
};
