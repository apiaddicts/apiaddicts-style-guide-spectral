const described = { description: 'Ok' };
const ref = (name) => ({ $ref: `#/components/responses/${name}` });

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Fleet Maintenance API', version: '2.1.0' },
  servers: [{ url: 'https://api.fleet.example.com/maintenance/v2' }],
  paths: {
    '/vehicles': { $ref: '#/x-path-templates/Vehicles' },
    '/v1/vehicles': { $ref: '#/x-path-templates/Vehicles' },
    '/legacy/vehicles': { $ref: '#/x-path-templates/LegacyVehicles' },
    '/reports': { $ref: '#/x-path-templates/Reports%20v2' },
    '/files': { $ref: '#/x-path-templates/~1files~1{fileId}' },
    '/archive': { post: { $ref: '#/x-operations/archive' } },
    '/vehicles/import': { post: { operationId: 'importVehicles', responses: { $ref: '#/x-response-sets/bulk' } } },
    '/vehicles/bulk': {
      post: { operationId: 'bulkVehicles', responses: { 200: ref('loop') } },
      put: { operationId: 'replaceVehicles', responses: { 200: ref('missing') } },
      patch: { operationId: 'chainVehicles', responses: { 200: ref('ChainStartResponse') } },
      delete: { operationId: 'purgeVehicles', responses: { 200: ref('purge~1modeResponse') } },
    },
    '/vehicles/{vehicleId}/services': {
      post: {
        operationId: 'scheduleService',
        responses: { 201: ref('ServiceScheduledResponse') },
        callbacks: {
          statusChanged: { $ref: '#/components/callbacks/StatusEvent' },
          serviceDue: { '{$request.body#/dueUrl}': { $ref: '#/x-path-templates/ServiceDueCallback' } },
          loop: { $ref: '#/components/callbacks/Loop' },
        },
      },
    },
  },
  'x-path-templates': {
    Vehicles: { get: { operationId: 'listVehicles', responses: { 200: ref('VehicleList') } } },
    LegacyVehicles: { $ref: '#/x-path-templates/Vehicles' },
    'Reports v2': { get: { operationId: 'listReports', responses: { 200: ref('ReportFile') } } },
    '/files/{fileId}': { get: { operationId: 'getFile', responses: { 200: ref('FileContent') } } },
    ServiceDueCallback: { post: { operationId: 'serviceDue', responses: { 200: ref('ServiceDueAck') } } },
    Unused: { get: { operationId: 'unused', responses: { 200: ref('UnusedResult') } } },
  },
  'x-operations': { archive: { operationId: 'archiveVehicles', responses: { 202: ref('ArchiveAccepted') } } },
  'x-response-sets': { bulk: { 200: ref('BulkResult'), 207: ref('MultiStatusResponse') } },
  components: {
    responses: {
      VehicleList: described,
      ReportFile: described,
      FileContent: described,
      ServiceDueAck: described,
      UnusedResult: described,
      ArchiveAccepted: described,
      BulkResult: described,
      MultiStatusResponse: described,
      ServiceScheduledResponse: described,
      StatusAck: described,
      loop: ref('loop'),
      ChainStartResponse: ref('ChainMiddle'),
      ChainMiddle: ref('ChainEndResponse'),
      ChainEndResponse: described,
      'purge/modeResponse': ref('purgeMode'),
      purgeMode: described,
    },
    callbacks: {
      StatusEvent: { '{$request.body#/statusUrl}': { post: { operationId: 'serviceStatus', responses: { 200: ref('StatusAck') } } } },
      Loop: { $ref: '#/components/callbacks/Loop' },
    },
  },
};
