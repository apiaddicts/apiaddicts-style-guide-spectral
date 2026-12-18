module.exports = {
  swagger: '2.0',
  info: { title: 'Vehicle Registry API', version: '1.0.0' },
  host: 'api.vehicles.apiquality.io:8443',
  basePath: '/api-vehicular/v1',
  schemes: ['https'],
  paths: {
    '/vehicles': { get: { responses: { 200: { description: 'Vehicles returned' } } } },
  },
};
