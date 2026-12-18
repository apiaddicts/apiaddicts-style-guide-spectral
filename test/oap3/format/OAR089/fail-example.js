const ok = { 200: { description: 'Ok' } };
const created = { 201: { description: 'Created' } };
const json = (schema) => ({ content: { 'application/json': { schema: { $ref: `#/components/schemas/${schema}` } } } });

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Library Loans API', version: '2.4.0' },
  servers: [{ url: 'https://api.library.example.com/loans/v2' }],
  paths: {
    '/loans': {
      post: {
        operationId: 'createLoan',
        requestBody: { $ref: '#/components/requestBodies/LoanRequest' },
        responses: created,
        callbacks: {
          loanApproved: {
            '{$request.body#/callbackUrl}': {
              post: { operationId: 'loanApproved', requestBody: { $ref: '#/components/requestBodies/ApprovalPayload' }, responses: ok },
            },
          },
        },
      },
      put: { operationId: 'replaceLoans', requestBody: { $ref: '#/components/requestBodies/LoanBody' }, responses: ok },
    },
    '/loans/{loanId}': {
      get: { operationId: 'searchLoan', requestBody: { $ref: '#/components/requestBodies/searchbody' }, responses: ok },
      put: { operationId: 'updateLoan', requestBody: { $ref: './bodies/loanUpdate.yaml' }, responses: ok },
      patch: { operationId: 'patchLoan', requestBody: { $ref: 'common.yaml#/components/requestBodies/LoanPatch' }, responses: ok },
      delete: { operationId: 'cancelLoan', requestBody: { $ref: '#/components/requestBodies/CancellationBody' }, responses: ok },
      options: { operationId: 'loanOptions', requestBody: { $ref: '#/components/requestBodies/PreflightBodies' }, responses: ok },
      head: { operationId: 'loanHead', requestBody: { $ref: '#/components/requestBodies/HeadCheck' }, responses: ok },
      trace: { operationId: 'traceLoan', requestBody: { $ref: '#/components/requestBodies/TraceRequest' }, responses: ok },
    },
    '/members': {
      post: { operationId: 'createMember', requestBody: { $ref: '#/components/requestBodies/MemberAlias' }, responses: created },
      put: { operationId: 'replaceMember', requestBody: json('Member'), responses: ok },
    },
  },
  components: {
    schemas: {
      Loan: { type: 'object', properties: { id: { type: 'string' }, dueDate: { type: 'string', format: 'date' } } },
      Member: { type: 'object', properties: { name: { type: 'string' } } },
    },
    requestBodies: {
      LoanRequest: json('Loan'),
      LoanBody: json('Loan'),
      ApprovalPayload: json('Loan'),
      searchbody: json('Loan'),
      CancellationBody: json('Loan'),
      PreflightBodies: json('Loan'),
      HeadCheck: json('Loan'),
      TraceRequest: json('Loan'),
      ReminderPayload: json('Loan'),
      MemberAlias: { $ref: '#/components/requestBodies/MemberCreate' },
      MemberBodyAlias: { $ref: '#/components/requestBodies/MemberCreateBody' },
      MemberCreate: json('Member'),
      MemberCreateBody: json('Member'),
    },
    callbacks: {
      ReturnReminder: {
        '{$request.body#/reminderUrl}': {
          post: { operationId: 'returnReminder', requestBody: { $ref: '#/components/requestBodies/ReminderPayload' }, responses: ok },
        },
      },
    },
  },
};
