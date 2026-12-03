module.exports = {
  swagger: '2.0',
  info: { version: '1.0.0', title: 'Inventory API' },
  basePath: '/api-inventory/v1',
  paths: {
    '/items': {
      get: {
        parameters: [{ name: 'page', in: 'query', type: 'integer' }],
        responses: { 200: { description: 'Items' } },
      },
      post: {
        consumes: ['application/json'],
        parameters: [{ name: 'item', in: 'body', schema: { type: 'object' } }],
        responses: { 201: { description: 'Created' } },
      },
    },
    '/items/{itemId}': {
      parameters: [
        { name: 'itemId', in: 'path', required: true, type: 'string' },
        { $ref: '#/parameters/ItemBody' },
      ],
      put: {
        consumes: ['application/json'],
        responses: { 200: { description: 'Updated' } },
      },
      delete: {
        consumes: ['application/json'],
        responses: { 204: { description: 'Deleted' } },
      },
    },
    '/items/{itemId}/photo': {
      post: {
        consumes: ['multipart/form-data', 'application/json'],
        parameters: [{ name: 'photo', in: 'formData', type: 'file' }],
        responses: { 201: { description: 'Uploaded' } },
      },
      patch: {
        consumes: ['application/json'],
        parameters: [{ name: 'metadata', in: 'body', schema: { type: 'object' } }],
        responses: { 200: { description: 'Patched' } },
      },
    },
    '/items/{itemId}/archive': {
      post: {
        responses: { 202: { description: 'Archived' } },
      },
    },
  },
  parameters: {
    ItemBody: { name: 'item', in: 'body', schema: { type: 'object' } },
  },
};
