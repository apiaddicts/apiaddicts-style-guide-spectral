const ok = { 200: { description: 'Ok' } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Library Loans API', version: '2.4.0' },
  host: 'api.library.example.com',
  basePath: '/loans/v2',
  paths: {
    '/loans': {
      post: {
        operationId: 'createLoan',
        parameters: [{ $ref: '#/parameters/LoanRequest' }],
        requestBody: { $ref: '#/x-request-bodies/LoanRequest' },
        responses: ok,
      },
      put: {
        operationId: 'replaceLoans',
        parameters: [{ in: 'body', name: 'loan', schema: { $ref: '#/definitions/LoanRequest' } }],
        'x-requestBody': { $ref: '#/x-request-bodies/LoanRequest' },
        responses: ok,
      },
    },
    '/loans/{loanId}': {
      $ref: '#/x-path-templates/Loan',
      patch: { operationId: 'patchLoan', requestBody: { $ref: 'common.yaml#/components/requestBodies/LoanPatch' }, responses: ok },
    },
  },
  'x-path-templates': { Loan: { put: { operationId: 'updateLoan', requestBody: { $ref: '#/x-request-bodies/LoanUpdate' }, responses: ok } } },
  'x-request-bodies': { LoanRequest: { description: 'Loan' }, LoanUpdate: { description: 'Loan update' } },
  components: { requestBodies: { Alias: { $ref: '#/x-request-bodies/LoanRequest' } } },
  parameters: { LoanRequest: { in: 'body', name: 'loan', schema: { $ref: '#/definitions/LoanRequest' } } },
  definitions: { LoanRequest: { type: 'object', properties: { requestBody: { $ref: '#/definitions/LoanRequest' } } } },
};
