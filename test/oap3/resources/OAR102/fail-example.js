module.exports = {
  openapi: '3.0.3',
  info: { title: 'Merchant Balances API', version: '1.0.0' },
  servers: [
    { url: 'https://domain.com/hola/hola' },
    { url: 'https://domain.com/hola/hello' },
    { url: 'https://domain.com/anything/hello/more', description: 'Only the second part is checked' },
    { url: 'https://domain.com/hola', description: 'No second part' },
    { url: '/hola/v1', description: 'Relative' },
    { url: 'https://domain.com/hola/HELLO', description: 'Values are case-sensitive' },
    { url: 'https://domain.com/hola/{version}', variables: { version: { default: 'hello' } } },
    { url: 'https://domain.com/hola/hello?next=/a/b', description: 'The query is not part of the base path' },
    { url: 'https://domain.com/hola/v1/../hello', description: 'Parent segment inside the path' },
    { url: 'domain.com/hello/v1', description: 'Host without scheme is read as a relative path' },
  ],
  paths: {
    '/balances': {
      servers: [{ url: 'https://domain.com/legacy/balances' }],
      get: { servers: [{ url: '/reports/balances' }], responses: { 200: { description: 'Balances returned' } } },
    },
  },
};
