const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: ['object', 'null'] } } } } };

module.exports = {
  openapi: '3.2.0',
  $self: 'https://api.inventory.example.com/openapi.yaml',
  info: { title: 'Inventory API', version: '1.3.0' },
  servers: [{ url: 'https://api.inventory.example.com/v1' }],
  paths: {
    '/items': {
      get: { operationId: 'listItems', responses: ok },
      query: { operationId: 'searchItems', requestBody: { content: { 'application/json': { schema: { type: 'object' } } } }, responses: ok },
    },
    '/status': {
      get: { operationId: 'getStatus', responses: ok },
      query: { operationId: 'queryStatus', responses: ok },
      additionalOperations: {
        PURGE: { operationId: 'purgeStatusCache', responses: { 204: { description: 'Purged' } } },
        LINK: { operationId: 'linkStatus', responses: { 204: { description: 'Linked' } } },
      },
    },
  },
};
