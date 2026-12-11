const F = 'x-custom-example';
const schema = { type: 'string' };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Fleet Documents API', version: '1.2.0', 'x-owner': 'documents-team' },
  servers: [{ url: 'https://api.documents.example.com/v1' }],
  paths: {
    '/a': {
      [F]: 'path level',
      get: { responses: { 200: { description: 'Ok' }, 404: {} } },
    },
    '/b': {
      get: { [F]: 'operation level', responses: { 200: { description: 'Ok' }, default: { description: 'Error' } } },
      post: { responses: { 200: { description: 'Ok' }, 201: { description: 'Created' } } },
    },
    '/c': {
      get: { responses: { 200: { [F]: 'response level', description: 'Ok' }, 404: { description: 'Not found' }, 'x-note': { description: 'Extension keys are not responses' } } },
      delete: { responses: { 204: { description: 'Deleted' } } },
    },
    '/d': {
      parameters: [{ name: 'id', in: 'path', required: true, schema }],
      get: {
        parameters: [{ $ref: '#/components/parameters/Limit' }],
        responses: {
          200: { description: 'Ok', headers: { 'X-Rate': { $ref: '#/components/headers/RateHeader' } } },
          default: { $ref: '#/components/responses/Error' },
        },
      },
      put: { [F]: 'operation level', responses: { 200: { description: 'Ok' } } },
    },
    'x-legacy-routes': { get: { responses: { 200: { description: 'Extension keys are not paths' } } } },
  },
  components: {
    schemas: { Order: { type: 'object', [F]: 'schema level' }, Line: { type: 'object' } },
    parameters: { Limit: { name: 'limit', in: 'query', schema: { type: 'integer' } } },
    headers: { RateHeader: { schema, [F]: 'header level' } },
    responses: { Error: { description: 'Error', headers: { 'X-Error': { schema } } } },
  },
};
