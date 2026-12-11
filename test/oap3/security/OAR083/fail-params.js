const query = (name) => ({ name, in: 'query', schema: { type: 'string' } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Banking Accounts API', version: '6.1.0' },
  servers: [{ url: 'https://api.bank.example.com/accounts/v6' }],
  paths: {
    '/examples': { get: { parameters: [query('email'), query('token')], responses: ok } },
    '/accounts': {
      get: { parameters: [query('password')], responses: ok },
      put: { parameters: [query('Token')], responses: ok },
    },
    '/accounts/{accountId}': {
      parameters: [{ name: 'accountId', in: 'path', required: true, schema: { type: 'string' } }],
      get: { parameters: [query('apiKey')], responses: ok },
    },
    '/status': { get: { parameters: [query('email')], responses: ok } },
  },
};
