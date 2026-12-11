const query = (name) => ({ name, in: 'query', schema: { type: ['string', 'null'] } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.2.0',
  info: { title: 'Event Catalog API', version: '1.0.0' },
  servers: [{ url: 'https://api.events.example.com/catalog/v1' }],
  paths: {
    '/events': {
      get: { parameters: [query('page')], responses: ok },
      query: { parameters: [query('email')], responses: ok },
      additionalOperations: { PURGE: { parameters: [query('password')], responses: ok } },
    },
  },
};
