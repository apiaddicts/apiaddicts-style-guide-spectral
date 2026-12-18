const F = 'x-custom-example';

module.exports = {
  swagger: '2.0',
  info: { title: 'Fleet Documents API', version: '1.2.0', 'x-owner': 'documents-team' },
  host: 'api.documents.example.com',
  basePath: '/documents/v1',
  tags: [{ name: 'Documents' }],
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
      parameters: [{ name: 'id', in: 'path', required: true, type: 'string' }],
      get: {
        parameters: [{ $ref: '#/parameters/Limit' }],
        responses: {
          200: { description: 'Ok', headers: { 'X-Rate': { type: 'integer', [F]: 'header level' } } },
          default: { $ref: '#/responses/Error' },
        },
      },
      put: { [F]: 'operation level', responses: { 200: { description: 'Ok' } } },
    },
    'x-legacy-routes': { get: { responses: { 200: { description: 'Extension keys are not paths' } } } },
  },
  definitions: { Order: { type: 'object', [F]: 'schema level' }, Line: { type: 'object' } },
  parameters: { Limit: { name: 'limit', in: 'query', type: 'integer' } },
  responses: { Error: { description: 'Error', headers: { 'X-Error': { type: 'string' } } } },
};
