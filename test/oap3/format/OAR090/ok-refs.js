const described = { description: 'Ok' };
const ref = (name) => ({ $ref: `#/components/responses/${name}` });

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Fleet Maintenance API', version: '2.1.0' },
  servers: [{ url: 'https://api.fleet.example.com/maintenance/v2' }],
  paths: {
    '/vehicles': { $ref: '#/x-path-templates/Vehicles' },
    '/loop': { $ref: '#/paths/~1loop' },
    '/ghost': { $ref: '#/x-path-templates/Missing' },
    '/external': { $ref: './paths/vehicles.yaml' },
    '/remote': { $ref: 'https://specs.fleet.example.com/vehicles.yaml#/paths/~1vehicles' },
    '/archive': { post: { $ref: '#/x-operations/missing' }, put: { $ref: './operations/archive.yaml' } },
    '/vehicles/import': {
      post: { operationId: 'importVehicles', responses: { $ref: '#/x-response-sets/missing' } },
      put: { operationId: 'replaceVehicles', responses: { $ref: './responses/bulk.yaml' } },
    },
    '/vehicles/bulk': {
      post: { operationId: 'bulkVehicles', responses: { 200: ref('VehicleAliasResponse') } },
      put: { operationId: 'replaceBulk', responses: { 200: { $ref: '#VehicleResponse' } } },
      patch: { operationId: 'patchBulk', responses: { 200: { $ref: '#/x-responses/DraftResponse' } } },
    },
    '/vehicles/{vehicleId}/services': {
      post: {
        operationId: 'scheduleService',
        responses: { 201: ref('VehicleResponse') },
        callbacks: {
          loop: { $ref: '#/components/callbacks/Loop' },
          ghost: { $ref: '#/components/callbacks/Missing' },
          external: { $ref: './callbacks/status.yaml' },
          dangling: { '{$request.body#/url}': { $ref: '#/x-path-templates/Missing' } },
        },
      },
    },
  },
  'x-path-templates': {
    Vehicles: { get: { operationId: 'listVehicles', responses: { 200: ref('VehicleResponse') } } },
    Unused: { get: { operationId: 'unused', responses: { 200: ref('UnusedResult') } } },
  },
  'x-response-sets': { stale: { 200: ref('StaleResult') } },
  'x-responses': { DraftResponse: described, Stale: ref('StaleResult') },
  components: {
    responses: {
      VehicleResponse: described,
      VehicleAliasResponse: ref('VehicleResponse'),
      UnusedResult: described,
      StaleResult: described,
    },
    callbacks: { Loop: { $ref: '#/components/callbacks/Loop' } },
  },
};
