module.exports = {
  openapi: '3.0.3',
  info: { title: 'Merchant Balances API', version: '1.0.0' },
  servers: [
    { url: 'https://domain.com/entregas/balances' },
    { url: 'https://domain.com/hello/balances' },
    { url: 'https://domain.com/hello', description: 'Only the first part' },
    { url: 'https://domain.com', description: 'No base path' },
    { url: '/entregas/v1', description: 'Relative' },
    { url: '../hello/v1', description: 'Relative with a parent segment' },
    { url: 'https://domain.com/Hello/v1', description: 'Values are case-sensitive' },
    { url: 'https://domain.com//hello/v1', description: 'Empty segments are not parts' },
    { url: 'https://domain.com/{area}/v1', variables: { area: { default: 'hello' } } },
    { url: 'https://domain.com/hello-world/v1', description: 'Only whole parts match' },
    { url: 'https://domain.com/?next=/hello', description: 'The query is not part of the base path' },
    { url: 'domain.com/hello/v1', description: 'Host without scheme is read as a relative path' },
  ],
  paths: {
    '/balances': {
      servers: [{ url: 'https://domain.com/legacy/balances' }],
      get: { servers: [{ url: '/reports/balances' }], responses: { 200: { description: 'Balances returned' } } },
    },
  },
};
