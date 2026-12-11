const header = { schema: { type: ['string', 'null'] } };

module.exports = {
  openapi: '3.2.0',
  $self: 'https://api.search.example.com/openapi.yaml',
  info: { title: 'Search API', version: '3.0.0' },
  servers: [{ url: 'https://api.search.example.com/v3' }],
  paths: {
    '/search': {
      get: { responses: { 200: { description: 'Results', headers: { 'X-API-Key': header } } } },
      query: { responses: { 200: { headers: { 'X-API-Key': header }, description: 'Query results' } } },
      additionalOperations: {
        PURGE: { responses: { 202: { headers: { 'X-API-Key': header }, description: 'Purged' } } },
      },
    },
  },
};
