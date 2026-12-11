const query = (name) => ({ name, in: 'query', schema: { type: ['integer', 'null'] } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.2.0',
  info: { title: 'Event Catalog API', version: '1.0.0' },
  servers: [{ url: 'https://api.events.example.com/catalog/v1' }],
  paths: {
    '/events': {
      get: { parameters: [query('$total'), query('$start')], responses: ok },
      query: { responses: ok },
      additionalOperations: { COPY: { responses: ok } },
    },
    '/venues': {
      parameters: [query('$start'), query('$total')],
      get: { responses: ok },
    },
    '/ping': { get: { responses: ok } },
  },
};
