module.exports = {
  openapi: '3.2.0',
  info: { title: 'Merchant Refunds API', version: '1.1.0' },
  servers: [
    { name: 'production', url: 'https://domain.com/refunds/hello' },
    { name: 'sandbox', url: 'https://sandbox.domain.com/refunds' },
  ],
  paths: {
    '/refunds': {
      query: { servers: [{ url: 'https://search.example.com/search/refunds' }], responses: { 200: { description: 'Refunds found' } } },
      additionalOperations: {
        PURGE: { servers: [{ url: 'https://purge.example.com/purge/refunds' }], responses: { 204: { description: 'Purged' } } },
      },
    },
  },
};
