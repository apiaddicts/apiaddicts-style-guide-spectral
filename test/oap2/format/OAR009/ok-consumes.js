module.exports = {
  swagger: '2.0',
  info: { version: '1.0.0', title: 'Customer Records API' },
  basePath: '/api-customers/v1',
  consumes: ['application/xml', 'application/json'],
  produces: ['application/json'],
  paths: {
    '/customers': {
      get: {
        responses: { 200: { description: 'Customers' } },
      },
      post: {
        parameters: [{ $ref: '#/parameters/CustomerBody' }],
        responses: { 201: { description: 'Created' } },
      },
    },
    '/customers/{customerId}': {
      parameters: [{ name: 'customerId', in: 'path', required: true, type: 'string' }],
      put: {
        consumes: ['text/plain', 'application/json'],
        parameters: [{ name: 'customer', in: 'body', schema: { type: 'string' } }],
        responses: { 200: { description: 'Updated' } },
      },
      patch: {
        consumes: ['Application/JSON'],
        parameters: [{ name: 'changes', in: 'body', schema: { type: 'object' } }],
        responses: { 200: { description: 'Patched' } },
      },
      delete: {
        consumes: [],
        responses: { 204: { description: 'Deleted' } },
      },
      options: {
        consumes: ['application/json'],
        responses: { 200: { description: 'Options' } },
      },
    },
    '/customers/{customerId}/documents': {
      post: {
        consumes: ['multipart/form-data', 'application/json'],
        parameters: [{ name: 'file', in: 'formData', type: 'file' }],
        responses: { 201: { description: 'Uploaded' } },
      },
      put: {
        consumes: ['application/json'],
        parameters: [{ name: 'document', in: 'body', schema: { type: 'object' } }],
        responses: { 200: { description: 'Replaced' } },
      },
    },
    'x-draft': {
      post: {
        consumes: ['application/xml'],
        responses: { 200: { description: 'Extension' } },
      },
    },
  },
  parameters: {
    CustomerBody: { name: 'customer', in: 'body', schema: { type: 'object' } },
  },
};
