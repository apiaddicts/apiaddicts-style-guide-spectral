const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: ['object', 'null'] } } } } };

module.exports = {
  openapi: '3.2.0',
  info: { title: 'Inventory API', version: '1.3.0' },
  paths: {
    '/items': { get: { operationId: 'listItems', responses: ok } },
    '/status': {
      query: { operationId: 'queryStatus', responses: ok },
      additionalOperations: {
        GET: { operationId: 'getStatusAsAdditional', responses: ok },
        PURGE: { operationId: 'purgeStatusCache', responses: { 204: { description: 'Purged' } } },
      },
    },
  },
};
