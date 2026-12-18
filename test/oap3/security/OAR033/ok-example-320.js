const header = (name) => ({ name, in: 'header', schema: { type: ['string', 'null'] } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.2.0',
  info: { title: 'Event Catalog API', version: '1.0.0' },
  servers: [{ url: 'https://api.events.example.com/catalog/v1' }],
  paths: {
    '/events': {
      get: { parameters: [header('x-request-id')], responses: ok },
      query: { parameters: [header('x-request-id')], responses: ok },
      additionalOperations: { LINK: { parameters: [header('x-link-reason')], responses: ok } },
    },
  },
};
