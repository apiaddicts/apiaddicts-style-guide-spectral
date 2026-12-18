module.exports = {
  openapi: '3.2.0',
  info: { title: 'Parking Sessions API', version: '1.4.0' },
  servers: [
    { name: 'production', url: 'https://api.apiquality.io/api-parking/v1' },
    { name: 'sandbox', url: 'https://sandbox.parking.apiquality.io/api-parking/v1' },
  ],
  paths: {
    '/sessions': {
      query: { servers: [{ url: 'https://search.example.com' }], responses: { 200: { description: 'Sessions found' } } },
      additionalOperations: {
        PURGE: { servers: [{ url: 'https://purge.example.com' }], responses: { 204: { description: 'Purged' } } },
      },
    },
  },
};
