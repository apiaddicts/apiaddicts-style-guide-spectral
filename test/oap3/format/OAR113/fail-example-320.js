module.exports = {
  openapi: '3.2.0',
  $self: 'https://api.reports.example.com/openapi.yaml',
  info: { title: 'Reports API', version: '4.1.0' },
  servers: [{ url: 'https://api.reports.example.com/v4' }],
  paths: {
    '/reports': {
      get: { responses: { 200: { description: 'Reports' } } },
      query: { responses: { 200: { description: 'Query operations are not GET' } } },
      additionalOperations: {
        PURGE: { responses: { 200: { description: 'Additional operations are not GET' } } },
      },
    },
  },
};
