const query = (name) => ({ name, in: 'query', type: 'string' });
const pathParam = (name) => ({ name, in: 'path', required: true, type: 'string' });
const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };

module.exports = {
  swagger: '2.0',
  info: { title: 'Sales Reporting API', version: '5.0.0' },
  host: 'api.sales.example.com',
  basePath: '/sales/v5',
  paths: {
    '/orders': { get: { parameters: [query('$top')], responses: ok } },
    '/examples': { get: { parameters: [query('param1')], responses: ok } },
    '/examples/{exampleId}': { parameters: [pathParam('exampleId')], get: { responses: ok } },
    '/status': { get: { parameters: [query('param1'), query('param2'), query('param3')], responses: ok } },
    '/v1/examples': { get: { responses: ok } },
  },
};
