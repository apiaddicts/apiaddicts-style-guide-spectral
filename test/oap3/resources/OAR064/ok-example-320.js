const nullable = (type) => ({ type: [type, 'null'] });
const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: nullable('object') } } } });
const op = (operationId, responses) => ({ operationId, responses });
const M = 'patch';

module.exports = {
  openapi: '3.2.0',
  $self: 'https://api.inventory.example.com/openapi.yaml',
  info: { title: 'Inventory API', version: '1.3.0' },
  servers: [{ url: 'https://api.inventory.example.com/v1' }],
  paths: {
    '/items': {
      [M]: op('patchItems', { ...resp(200, 'Ok'), ...resp(400, 'Invalid request') }),
      query: op('queryItems', resp(500, 'Query operations belong to no rule of this family')),
      additionalOperations: { PURGE: op('purgeItems', resp(500, 'Additional operations are not checked')) },
    },
    '/items/{itemId}': { $ref: '#/components/pathItems/Item' },
    '/search': { query: op('searchItems', resp(500, 'No PATCH operation here')) },
    '/exports': { [M]: op('patchExports', { ...resp(200, 'Ok'), ...resp(429, 'Too many requests') }) },
    '/status': { [M]: op('patchStatus', resp(500, 'Excluded by default')) },
  },
  components: {
    pathItems: {
      Item: { $ref: '#/components/pathItems/ItemBase' },
      ItemBase: { [M]: op('patchItem', { ...resp(200, 'Ok'), ...resp(409, 'Conflict') }) },
    },
  },
};
