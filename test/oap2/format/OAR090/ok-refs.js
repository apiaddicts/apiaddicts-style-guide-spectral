const described = { description: 'Ok' };
const ref = (name) => ({ $ref: `#/responses/${name}` });

module.exports = {
  swagger: '2.0',
  info: { title: 'Fleet Maintenance API', version: '2.1.0' },
  host: 'api.fleet.example.com',
  basePath: '/maintenance/v2',
  paths: {
    '/vehicles': { $ref: '#/x-path-templates/Vehicles' },
    '/loop': { $ref: '#/paths/~1loop' },
    '/ghost': { $ref: '#/x-path-templates/Missing' },
    '/external': { $ref: './paths/vehicles.yaml' },
    '/vehicles/import': {
      post: { operationId: 'importVehicles', responses: { $ref: '#/x-response-sets/missing' } },
      put: { operationId: 'replaceVehicles', responses: { $ref: './responses/bulk.yaml' } },
    },
    '/vehicles/bulk': {
      post: { operationId: 'bulkVehicles', responses: { 200: ref('VehicleAliasResponse') } },
      put: { operationId: 'replaceBulk', responses: { 200: { description: 'Bulk', schema: { $ref: '#/definitions/missingResponse' } } } },
      patch: { operationId: 'patchBulk', responses: { 200: { description: 'Bulk', schema: { $ref: '#/definitions/loopResponse' } } } },
    },
  },
  'x-path-templates': {
    Vehicles: { get: { operationId: 'listVehicles', responses: { 200: ref('VehicleResponse') } } },
    Unused: { get: { operationId: 'unused', responses: { 200: ref('UnusedResult') } } },
  },
  definitions: { loopResponse: { $ref: '#/definitions/loopResponse' }, Unused: { $ref: '#/definitions/UnusedSchema' }, UnusedSchema: { type: 'object' } },
  responses: {
    VehicleResponse: { description: 'Vehicle', schema: { $ref: '#/definitions/VehicleResponse' } },
    VehicleAliasResponse: ref('VehicleResponse'),
    UnusedResult: described,
  },
};
