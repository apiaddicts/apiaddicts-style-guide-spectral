const query = (name) => ({ name, in: 'query', schema: { type: 'string' } });
const pathParam = (name) => ({ name, in: 'path', required: true, schema: { type: 'string' } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Sales Reporting API', version: '5.0.0' },
  servers: [{ url: 'https://api.sales.example.com/sales/v5' }],
  paths: {
    '/orders': { get: { parameters: [query('$top')], responses: ok } },
    '/examples': { get: { parameters: [query('param1')], responses: ok } },
    '/examples/{exampleId}': { parameters: [pathParam('exampleId')], get: { responses: ok } },
    '/status': { get: { parameters: [query('param1'), query('param2'), query('param3')], responses: ok } },
    '/v1/examples': { get: { responses: ok } },
  },
};
