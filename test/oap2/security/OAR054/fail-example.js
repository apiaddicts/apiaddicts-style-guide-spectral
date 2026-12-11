module.exports = {
  swagger: '2.0',
  info: { title: 'Vehicle Registry API', version: '1.0.0' },
  host: 'vehicles.example.com:8443',
  basePath: '/api-vehicular/v1',
  schemes: ['https'],
  'x-servers': [{ url: 'https://api.apiquality.io/api-vehicular/v1' }],
  paths: {
    '/vehicles': { get: { responses: { 200: { description: 'Vehicles returned' } } } },
  },
};
