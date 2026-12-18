module.exports = {
  openapi: '3.0.3',
  info: { title: 'Vehicle Registry API', version: '1.0.0' },
  servers: [
    { url: 'https://api-dev.apiquality.io/api-vehicular/v1' },
    { url: 'https://api-test.apiquality.io/api-vehicular/v1/' },
    { url: 'https://api.apiquality.io/api-vehicular/v1/' },
    { url: 'https://eu.vehicles.apiquality.io:8443/api-vehicular/v1', description: 'Nested subdomain and port' },
    { url: 'HTTPS://API.APIQUALITY.IO/api-vehicular/v1', description: 'Hosts are compared in lowercase' },
    { url: '//cdn.apiquality.io/api-vehicular/v1', description: 'Protocol-relative' },
    { url: 'wss://stream.apiquality.io/api-vehicular/v1', description: 'Another scheme' },
  ],
  paths: {
    '/vehicles': {
      servers: [{ url: '/relative/path/servers/are/not/checked' }],
      get: { servers: [{ url: 'https://read.vehicles.example.com/v1' }], responses: { 200: { description: 'Vehicles returned' } } },
    },
  },
};
