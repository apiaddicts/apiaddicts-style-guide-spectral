const query = (name) => ({ name, in: 'query', type: 'integer' });
const ok = { 200: { description: 'Ok', schema: { type: 'object' } } };
const get = (parameters) => ({ get: { ...(parameters ? { parameters } : {}), responses: ok } });

module.exports = {
  swagger: '2.0',
  info: { title: 'Sales Reporting API', version: '5.0.0' },
  host: 'api.sales.example.com',
  basePath: '/sales/v5',
  paths: {
    '/orders': get([query('$filter')]),
    '/orders/archive': get(),
    '/orders/{orderId}': get(),
    '/examples': get([query('$filter')]),
    '/examples/{exampleId}/items': get(),
    '/status': get(),
    '/statuses': get(),
    '/health/live': get(),
    '/me': get(),
    '/reports/ping': get(),
    '/shipping/rates': get([query('$start'), query('$total')]),
    '/api/v1/orders': get(),
  },
};
