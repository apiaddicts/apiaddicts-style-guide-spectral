module.exports = {
  openapi: '3.1.0',
  info: { version: '2.4.0', title: 'Payments Platform API' },
  paths: {
    '/payments': {
      post: {
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: { amount: { type: 'number' }, reference: { type: ['string', 'null'] } },
              },
            },
            'application/x-www-form-urlencoded': { schema: { type: 'object' } },
          },
        },
        responses: { 201: { description: 'Created' } },
      },
      query: {
        requestBody: { content: { 'application/xml': {} } },
        responses: { 200: { description: 'Not an operation before 3.2' } },
      },
      additionalOperations: {
        SEARCH: {
          requestBody: { content: { 'application/xml': {} } },
          responses: { 200: { description: 'Not an operation before 3.2' } },
        },
      },
    },
    '/payments/{paymentId}/refunds': {
      $ref: '#/components/pathItems/Refunds',
    },
    '/payments/{paymentId}/disputes': {
      post: {
        requestBody: {
          $ref: '#/components/requestBodies/Dispute',
          description: 'Dispute evidence',
        },
        responses: { 201: { description: 'Created' } },
      },
    },
  },
  webhooks: {
    paymentSettled: {
      post: {
        requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
        responses: { 200: { description: 'Received' } },
      },
    },
    paymentFailed: {
      post: {
        requestBody: { content: { 'application/json': { schema: { type: ['object', 'null'] } } } },
        responses: { 200: { description: 'Received' } },
      },
    },
  },
  components: {
    pathItems: {
      Refunds: {
        post: {
          requestBody: { content: { 'application/json': { schema: { type: 'string' } } } },
          responses: { 201: { description: 'Created' } },
        },
      },
      UnusedXml: {
        post: {
          requestBody: { content: { 'application/xml': {} } },
          responses: { 201: { description: 'Created' } },
        },
      },
    },
    requestBodies: {
      Dispute: { content: { 'application/json': { schema: { type: 'object' } } } },
    },
  },
};
