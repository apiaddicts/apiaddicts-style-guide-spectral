module.exports = {
  openapi: '3.0.3',
  info: { title: 'Life Insurance API', version: '1.0.0' },
  servers: [
    { url: 'https://api.example.com/api-seguros/v1' },
    { url: 'https://api.example.com:8443/api-seguros/v1/' },
    { url: '/api-seguros/v1' },
    { url: 'https://api.example.com' },
    { url: 'https://api.example.com/api-seguros' },
  ],
  paths: {
    '/policies': {
      servers: [{ url: 'https://api.example.com/legacy/api-seguros/v1/policies' }],
      get: { responses: { 200: { description: 'Policies returned' } } },
    },
  },
};
