module.exports = {
  openapi: '3.2.0',
  info: { title: 'Claims Intake API', version: '1.2.0' },
  servers: [
    { name: 'production', url: 'https://api.example.com/api-claims/v1' },
    { name: 'partner', url: 'https://partners.example.com/motor/api-claims/v1' },
  ],
  paths: {
    '/claims': {
      query: { servers: [{ url: 'https://search.example.com/a/b/c' }], responses: { 200: { description: 'Claims found' } } },
      additionalOperations: {
        PURGE: { servers: [{ url: 'https://purge.example.com/a/b/c' }], responses: { 204: { description: 'Purged' } } },
      },
    },
  },
};
