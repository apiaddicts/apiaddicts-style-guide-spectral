module.exports = {
  openapi: '3.2.0',
  $self: 'https://api.loans.example.com/openapi.yaml',
  info: { title: 'Loans Search API', version: '2.0.0' },
  paths: {
    '/loans': {
      get: { responses: { 200: { description: 'Loans' } } },
      query: { responses: { 200: { description: 'Query results' } } },
      additionalOperations: {
        PURGE: { responses: { 202: { description: 'Purged' } } },
      },
    },
    '/loans/{loanId}': {
      post: { responses: { 201: { description: 'Not recommended on an element' } } },
      query: { responses: { 200: { description: 'Query results' } } },
      additionalOperations: {
        PURGE: { responses: { 202: { description: 'Purged' } } },
      },
    },
  },
};
