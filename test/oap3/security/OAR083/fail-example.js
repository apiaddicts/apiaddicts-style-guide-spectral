const query = (name) => ({ name, in: 'query', schema: { type: 'string' } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Identity Directory API', version: '3.0.0' },
  servers: [{ url: 'https://api.identity.example.com/identity/v3' }],
  paths: {
    '/users': {
      get: { parameters: [query('page'), query('email')], responses: ok },
      post: { parameters: [query('password')], requestBody: { content: { 'application/json': { schema: { type: 'object' } } } }, responses: ok },
    },
    '/users/{userId}': {
      parameters: [{ name: 'userId', in: 'path', required: true, schema: { type: 'string' } }, query('Password')],
      delete: { responses: ok },
    },
    '/sessions': {
      head: { parameters: [query('email')], responses: ok },
      get: { parameters: [{ name: 'email', in: 'header', schema: { type: 'string' } }, query('emailAddress')], responses: ok },
    },
    '/contacts': {
      get: { parameters: [{ $ref: '#/components/parameters/EmailQuery' }], responses: ok },
      trace: { parameters: [{ $ref: '#/components/parameters/EmailQuery' }], responses: ok },
    },
    'x-internal-routes': { get: { parameters: [query('password')], responses: ok } },
  },
  components: {
    parameters: { EmailQuery: query('email') },
  },
};
