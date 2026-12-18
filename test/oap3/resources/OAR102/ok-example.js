module.exports = {
  openapi: '3.0.3',
  info: { title: 'Merchant Balances API', version: '1.0.0' },
  servers: [
    { url: 'https://domain.com/hola/hello' },
    { url: 'https://domain.com:8443/comercio/hello/' },
    { url: '/hola' },
    { url: 'https://domain.com' },
  ],
  paths: {
    '/balances': {
      servers: [{ url: 'https://domain.com/legacy/balances' }],
      get: { responses: { 200: { description: 'Balances returned' } } },
    },
  },
};
