module.exports = {
  swagger: '2.0',
  info: { title: 'Life Insurance API', version: '1.0.0' },
  host: 'api.example.com',
  basePath: '/api-seguros/v1/vida',
  'x-servers': [{ url: 'https://api.example.com/api-seguros/v1' }],
  paths: {
    '/policies': { get: { responses: { 200: { description: 'Policies returned' } } } },
  },
};
