module.exports = {
  openapi: '3.0.3',
  info: { title: 'Life Insurance API', version: '1.0.0' },
  servers: [
    { url: 'https://api.example.com/api-seguros/v1/vida', description: 'Three parts' },
    { url: 'https://api.example.com/api-seguros/v1' },
    { url: 'https://api.example.com/api-seguros/v1/', description: 'Trailing slash' },
    { url: '/api-seguros/v1/vida', description: 'Relative' },
    { url: '//cdn.example.com/api-seguros/v1/vida', description: 'Protocol-relative' },
    { url: 'https://api.example.com//api-seguros//v1//', description: 'Empty segments are not parts' },
    { url: '../catalog/api-seguros/v1', description: 'Relative with a parent segment' },
    { url: './api-seguros/v1', description: 'Relative with a current segment' },
    { url: 'https://api.example.com/api-seguros/v1/../v2', description: 'Parent segment inside the path' },
    { url: 'https://api.example.com/api-seguros/v1?expand=a/b/c#x/y/z', description: 'Query and fragment are not parts' },
    { url: 'https://api.example.com:8443/api-seguros/{version}/{channel}', variables: { version: { default: 'v1' }, channel: { default: 'web' } } },
    { url: 'wss://stream.example.com/api-seguros/v1/events', description: 'Another scheme' },
    { url: 'https://api.example.com', description: 'No base path' },
    { url: '', description: 'Empty url' },
    { description: 'Without url' },
    { url: 'api.example.com/api-seguros/v1', description: 'Host without scheme is read as a relative path' },
  ],
  paths: {
    '/policies': {
      servers: [{ url: 'https://api.example.com/legacy/api-seguros/v1/policies' }],
      get: { servers: [{ url: '/read/only/api-seguros/v1' }], responses: { 200: { description: 'Policies returned' } } },
    },
  },
};
