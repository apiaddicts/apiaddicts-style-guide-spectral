const query = (name) => ({ name, in: 'query', type: 'string' });
const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Identity Directory API', version: '3.0.0' },
  host: 'api.identity.example.com',
  basePath: '/identity/v3',
  parameters: { EmailQuery: query('emailDomain') },
  paths: {
    '/users': {
      get: { parameters: [query('page'), query('emailDomain')], responses: ok },
      post: { parameters: [{ name: 'body', in: 'body', schema: { type: 'object' } }], responses: ok },
    },
    '/users/{userId}': {
      parameters: [{ name: 'userId', in: 'path', required: true, type: 'string' }],
      delete: { responses: ok },
    },
    '/sessions': {
      head: { parameters: [{ name: 'password', in: 'header', type: 'string' }], responses: ok },
      get: { parameters: [{ name: 'email', in: 'header', type: 'string' }, query('emailAddress')], responses: ok },
    },
    '/contacts': {
      get: { parameters: [{ $ref: '#/parameters/EmailQuery' }], responses: ok },
      options: { parameters: [{ $ref: '#/parameters/EmailQuery' }], responses: ok },
    },
    'x-internal-routes': { get: { parameters: [query('password')], responses: ok } },
  },
};
