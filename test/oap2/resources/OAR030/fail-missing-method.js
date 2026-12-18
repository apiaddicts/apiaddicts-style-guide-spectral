const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Payments Gateway API', version: '3.4.0' },
  host: 'api.payments.example.com',
  basePath: '/payments/v3',
  paths: {
    '/charges': { get: { operationId: 'listCharges', responses: ok } },
    '/status': {
      parameters: [{ name: 'verbose', in: 'query', type: 'boolean' }],
      put: { operationId: 'replaceStatus', responses: ok },
      'x-get': { operationId: 'notAnOperation', responses: ok },
    },
  },
};
