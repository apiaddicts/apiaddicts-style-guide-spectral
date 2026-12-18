module.exports = {
  swagger: '2.0',
  info: { title: 'Merchant Balances API', version: '1.0.0' },
  host: 'domain.com',
  basePath: '/comercio/balances',
  paths: {
    '/hello/balances': { get: { responses: { 200: { description: 'Balances returned' } } } },
  },
};
