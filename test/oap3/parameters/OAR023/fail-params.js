const query = (name) => ({ name, in: 'query', schema: { type: 'integer' } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };
const get = (parameters) => ({ get: { ...(parameters ? { parameters } : {}), responses: ok } });

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Sales Reporting API', version: '5.0.0' },
  servers: [{ url: 'https://api.sales.example.com/sales/v5' }],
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
    '/shipping/rates': get([query('$total'), query('$start')]),
    '/api/v1/orders': get(),
  },
};
