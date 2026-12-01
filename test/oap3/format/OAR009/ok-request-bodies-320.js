module.exports = {
  openapi: '3.2.0',
  info: { version: '3.0.0', title: 'Catalog Search API' },
  paths: {
    '/products': {
      query: {
        requestBody: {
          content: {
            'application/json': { schema: { type: 'object' } },
            'application/sql': { schema: { type: 'string' } },
          },
        },
        responses: { 200: { description: 'Products' } },
      },
      post: {
        requestBody: { content: { 'application/json': { schema: { type: ['object', 'null'] } } } },
        responses: { 201: { description: 'Created' } },
      },
      additionalOperations: {
        COPY: {
          requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
          responses: { 201: { description: 'Copied' } },
        },
        LOCK: {
          responses: { 200: { description: 'Locked' } },
        },
      },
    },
    '/products/{productId}/images': {
      $ref: '#/components/pathItems/ProductImages',
    },
  },
  webhooks: {
    productIndexed: {
      query: {
        requestBody: { content: { 'application/json': {} } },
        responses: { 200: { description: 'Received' } },
      },
    },
  },
  components: {
    pathItems: {
      ProductImages: {
        put: {
          requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
          responses: { 200: { description: 'Replaced' } },
        },
      },
    },
  },
};
