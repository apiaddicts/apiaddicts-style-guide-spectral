const query = (name) => ({ name, in: 'query', type: 'string' });
const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Banking Accounts API', version: '6.1.0' },
  host: 'api.bank.example.com',
  basePath: '/accounts/v6',
  paths: {
    '/examples': { get: { parameters: [query('email'), query('token')], responses: ok } },
    '/accounts': {
      get: { parameters: [query('password')], responses: ok },
      put: { parameters: [query('Token')], responses: ok },
    },
    '/accounts/{accountId}': {
      parameters: [{ name: 'accountId', in: 'path', required: true, type: 'string' }],
      get: { parameters: [query('apiKey')], responses: ok },
    },
    '/status': { get: { parameters: [query('email')], responses: ok } },
  },
};
