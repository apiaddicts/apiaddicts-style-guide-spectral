const ok = { 200: { description: 'Ok' } };
const json = (schema) => ({ content: { 'application/json': { schema: { $ref: `#/components/schemas/${schema}` } } } });

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Library Loans API', version: '2.4.0' },
  servers: [{ url: 'https://api.library.example.com/loans/v2' }],
  paths: {
    '/loans': {
      post: {
        operationId: 'createLoan',
        requestBody: { $ref: '#/components/requestBodies/LoanBody' },
        responses: {
          201: {
            description: 'Created',
            links: { GetLoan: { operationId: 'getLoan', requestBody: '$response.body#/id' } },
          },
        },
        callbacks: {
          loanApproved: {
            '{$request.body#/callbackUrl}': {
              post: { operationId: 'loanApproved', requestBody: { $ref: '#/components/requestBodies/ApprovalBody' }, responses: ok },
              'x-retry': { requestBody: { $ref: '#/components/requestBodies/RetryRequest' } },
            },
          },
        },
      },
      get: { operationId: 'getLoan', responses: ok },
      query: { operationId: 'searchLoans', requestBody: { $ref: '#/components/requestBodies/SearchRequest' }, responses: ok },
      additionalOperations: { COPY: { operationId: 'copyLoan', requestBody: { $ref: '#/components/requestBodies/CopyRequest' }, responses: ok } },
      'x-draft-operation': { requestBody: { $ref: '#/components/requestBodies/DraftRequest' } },
    },
    '/members': {
      post: { operationId: 'createMember', requestBody: { $ref: '#/components/requestBodies/MemberAliasBody' }, responses: ok },
      put: {
        operationId: 'replaceMember',
        requestBody: {
          description: 'Member with its request body',
          content: { 'application/json': { schema: { type: 'object', properties: { requestBody: { $ref: '#/components/schemas/Member' } } } } },
        },
        responses: ok,
      },
      patch: { operationId: 'patchMember', requestBody: json('Member'), responses: ok },
    },
    'x-internal': { post: { requestBody: { $ref: '#/components/requestBodies/InternalRequest' } } },
  },
  webhooks: { loanOverdue: { post: { requestBody: { $ref: '#/components/requestBodies/OverdueRequest' }, responses: ok } } },
  'x-request-bodies': { Draft: { $ref: '#/components/requestBodies/DraftRequest' } },
  components: {
    schemas: {
      Loan: { type: 'object', properties: { id: { type: 'string' } } },
      Member: { type: 'object', properties: { name: { type: 'string' } } },
    },
    requestBodies: {
      LoanBody: json('Loan'),
      ApprovalBody: json('Loan'),
      ReminderBody: json('Loan'),
      MemberAliasBody: { $ref: '#/components/requestBodies/MemberCreateBody' },
      MemberCreateBody: json('Member'),
      RetryRequest: json('Loan'),
      SearchRequest: json('Loan'),
      CopyRequest: json('Loan'),
      DraftRequest: json('Loan'),
      InternalRequest: json('Loan'),
      OverdueRequest: json('Loan'),
      ArchiveRequest: json('Loan'),
    },
    pathItems: { Archive: { post: { requestBody: { $ref: '#/components/requestBodies/ArchiveRequest' }, responses: ok } } },
    callbacks: {
      ReturnReminder: {
        '{$request.body#/reminderUrl}': { post: { operationId: 'returnReminder', requestBody: { $ref: '#/components/requestBodies/ReminderBody' }, responses: ok } },
      },
    },
    links: { GetMember: { operationId: 'getMember', requestBody: { memberId: '$response.body#/id' } } },
  },
};
