module.exports = {
  openapi: '3.1.0',
  info: { title: 'Loans API', version: '1.2.0' },
  servers: [{ url: 'https://api.loans.example.com/v1' }],
  paths: {
    '/loans': {
      get: { responses: { 200: { description: 'Loans', content: { 'application/json': { schema: { type: ['array', 'null'] } } } } } },
      post: { responses: { 201: { description: 'Created' } } },
    },
    '/loans/{loanId}': { $ref: '#/components/pathItems/Loan' },
    'x-internal-routes': { put: { responses: { 200: { description: 'Extension keys are not paths' } } } },
  },
  webhooks: {
    loanReturned: { put: { responses: { 200: { description: 'Webhooks are not checked' } } } },
  },
  components: {
    pathItems: {
      Loan: { $ref: '#/components/pathItems/LoanBase' },
      LoanBase: {
        get: { responses: { 200: { description: 'Loan' } } },
        post: { responses: { 200: { description: 'Not recommended on an element' } } },
      },
      Unused: { put: { responses: { 200: { description: 'Unreferenced path items are not checked' } } } },
    },
  },
};
