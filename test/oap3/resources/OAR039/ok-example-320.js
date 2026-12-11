module.exports = {
  openapi: '3.2.0',
  $self: 'https://api.telehealth.example.com/openapi.yaml',
  info: { title: 'Telehealth Search API', version: '2.0.0' },
  paths: {
    '/search': {
      get: { responses: { 200: { description: 'Results' }, 400: { description: 'Bad request' }, 500: { description: 'Error' }, 503: { description: 'Unavailable' } } },
      query: { responses: { 200: { description: 'Query results' }, 400: { description: 'Bad request' } } },
      additionalOperations: {
        PURGE: { responses: { 202: { description: 'Purged' }, 404: { description: 'Not found' } } },
      },
    },
  },
};
