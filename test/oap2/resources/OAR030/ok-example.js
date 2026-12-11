const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Payments Gateway API', version: '3.4.0' },
  host: 'api.payments.example.com',
  basePath: '/payments/v3',
  schemes: ['https'],
  paths: {
    '/charges': { get: { operationId: 'listCharges', responses: ok }, post: { operationId: 'createCharge', responses: { 201: { description: 'Created' } } } },
    '/charges/{chargeId}': {
      parameters: [{ name: 'chargeId', in: 'path', required: true, type: 'string' }],
      get: { operationId: 'getCharge', responses: ok },
    },
    '/status': { get: { operationId: 'getStatus', security: [], responses: ok }, head: { operationId: 'headStatus', responses: { 200: { description: 'Ok' } } } },
    '/health': { $ref: '#/x-shared-path-items/health' },
    '/ping': { options: { operationId: 'pingOptions', responses: { 204: { description: 'Allowed methods' } } }, trace: { operationId: 'traceIsNotASwagger2Method', responses: ok } },
  },
  'x-shared-path-items': { health: { get: { operationId: 'getHealth', responses: ok }, patch: { operationId: 'patchHealth', responses: ok } } },
};
