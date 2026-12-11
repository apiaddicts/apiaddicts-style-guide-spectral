const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Payments Gateway API', version: '3.4.0' },
  host: 'api.payments.example.com',
  basePath: '/status',
  paths: {
    '/charges': { get: { operationId: 'listCharges', responses: ok } },
    '/status/live': { get: { operationId: 'getLiveStatus', responses: ok } },
    '/statuses': { get: { operationId: 'listStatuses', responses: ok } },
    '/STATUS': { get: { operationId: 'getUppercaseStatus', responses: ok } },
    '/v1/status': { get: { operationId: 'getVersionedStatus', responses: ok } },
  },
};
