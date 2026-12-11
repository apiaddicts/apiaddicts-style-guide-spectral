module.exports = {
  openapi: '3.2.0',
  $self: 'https://api.reports.example.com/openapi.yaml',
  info: { title: 'Reports API', version: '4.1.0' },
  servers: [{ url: 'https://api.reports.example.com/v4' }],
  paths: {
    '/reports': {
      get: { responses: { 200: { 'x-custom-example': 'response level', description: 'Reports' } } },
      query: { 'x-custom-example': 'operation level', responses: { 200: { description: 'Query results' } } },
      additionalOperations: {
        PURGE: { 'x-custom-example': 'operation level', responses: { 200: { description: 'Purged' } } },
      },
    },
  },
};
