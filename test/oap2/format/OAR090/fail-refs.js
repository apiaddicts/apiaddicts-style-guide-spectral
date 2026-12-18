const described = { description: 'Ok' };
const ref = (name) => ({ $ref: `#/responses/${name}` });

module.exports = {
  swagger: '2.0',
  info: { title: 'Fleet Maintenance API', version: '2.1.0' },
  host: 'api.fleet.example.com',
  basePath: '/maintenance/v2',
  paths: {
    '/vehicles': { $ref: '#/x-path-templates/Vehicles' },
    '/v1/vehicles': { $ref: '#/x-path-templates/Vehicles' },
    '/reports': { $ref: '#/x-path-templates/Reports%20v2' },
    '/files': { $ref: '#/x-path-templates/~1files~1{fileId}' },
    '/vehicles/import': { post: { operationId: 'importVehicles', responses: { $ref: '#/x-response-sets/bulk' } } },
    '/vehicles/bulk': {
      post: { operationId: 'bulkVehicles', responses: { 200: ref('loop') } },
      put: { operationId: 'replaceVehicles', responses: { 200: ref('missing') } },
      patch: { operationId: 'chainVehicles', responses: { 200: ref('ChainStartResponse') } },
      delete: { operationId: 'purgeVehicles', responses: { 200: { description: 'Purged', schema: { $ref: '#/definitions/PurgeResponse' } } } },
    },
  },
  'x-path-templates': {
    Vehicles: { get: { operationId: 'listVehicles', responses: { 200: ref('VehicleList') } } },
    'Reports v2': { get: { operationId: 'listReports', responses: { 200: { description: 'Report', schema: { $ref: '#/definitions/ReportFile' } } } } },
    '/files/{fileId}': { get: { operationId: 'getFile', responses: { 200: ref('FileContent') } } },
    Unused: { get: { operationId: 'unused', responses: { 200: ref('UnusedResult') } } },
  },
  'x-response-sets': { bulk: { 200: ref('BulkResult'), 207: ref('MultiStatusResponse') } },
  definitions: {
    ReportFile: { type: 'string', format: 'binary' },
    PurgeResponse: { $ref: '#/definitions/PurgeSummary' },
    PurgeSummary: { type: 'object' },
  },
  responses: {
    VehicleList: described,
    FileContent: described,
    UnusedResult: described,
    BulkResult: described,
    MultiStatusResponse: described,
    loop: ref('loop'),
    ChainStartResponse: ref('ChainMiddle'),
    ChainMiddle: { description: 'Chain', schema: { $ref: '#/definitions/PurgeSummary' } },
  },
};
