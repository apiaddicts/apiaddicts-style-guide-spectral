module.exports = {
  openapi: '3.0.3',
  info: { version: '1.0.0', title: 'Order Management API' },
  paths: {
    '/orders': {
      get: {
        parameters: [
          { name: 'filter', in: 'query', content: { 'application/xml': { schema: { type: 'object' } } } },
        ],
        responses: {
          200: { description: 'Orders', content: { 'application/xml': { schema: { $ref: '#/components/schemas/Order' } } } },
        },
      },
      post: {
        requestBody: { required: true, content: { 'application/xml': { schema: { $ref: '#/components/schemas/Order' } } } },
        responses: { 201: { description: 'Created' } },
        callbacks: {
          orderShipped: {
            '{$request.body#/callbackUrl}': {
              post: {
                requestBody: { content: { 'text/plain': { schema: { type: 'string' } } } },
                responses: { 204: { description: 'Acknowledged' } },
              },
            },
          },
        },
      },
    },
    '/orders/{orderId}': {
      put: {
        requestBody: { content: { 'multipart/form-data': { schema: { type: 'object' } } } },
        responses: { 200: { description: 'Updated' } },
      },
      patch: {
        requestBody: { content: {} },
        responses: { 200: { description: 'Patched' } },
      },
      delete: {
        requestBody: { description: 'Reason without media types' },
        responses: { 204: { description: 'Deleted' } },
      },
      trace: {
        requestBody: { content: { 'Application/XML': { schema: { type: 'object' } } } },
        responses: { 200: { description: 'Traced' } },
      },
    },
    '/orders/{orderId}/notes': {
      post: {
        requestBody: { $ref: '#/components/requestBodies/XmlNote' },
        responses: { 201: { description: 'Created' } },
      },
      put: {
        requestBody: { $ref: '#/components/requestBodies/XmlNote' },
        responses: { 200: { description: 'Updated' } },
      },
    },
    '/orders/{orderId}/attachments': {
      post: {
        requestBody: { $ref: '#/components/requestBodies/AttachmentAlias' },
        responses: { 201: { description: 'Created' } },
      },
      query: {
        requestBody: { content: { 'application/xml': {} } },
        responses: { 200: { description: 'Not an operation before 3.2' } },
      },
    },
    'x-draft': {
      post: {
        requestBody: { content: { 'application/xml': {} } },
        responses: { 200: { description: 'Extension' } },
      },
    },
  },
  webhooks: {
    orderCreated: {
      post: {
        requestBody: { content: { 'application/xml': {} } },
        responses: { 200: { description: 'Not part of OpenAPI 3.0' } },
      },
    },
  },
  components: {
    schemas: {
      Order: {
        type: 'object',
        properties: {
          content: { type: 'string' },
          total: { type: 'number' },
        },
      },
    },
    requestBodies: {
      XmlNote: { content: { 'application/xml': { schema: { type: 'string' } } } },
      AttachmentAlias: { $ref: '#/components/requestBodies/Attachment' },
      Attachment: { content: { 'image/png': { schema: { type: 'string', format: 'binary' } } } },
      UnusedXml: { content: { 'application/xml': { schema: { type: 'object' } } } },
    },
  },
};
