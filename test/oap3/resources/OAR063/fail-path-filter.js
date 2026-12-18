const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: { type: 'object' } } } } });
const M = 'put';

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Fulfilment API', version: '2.0.0' },
  servers: [{ url: 'https://api.fulfilment.example.com/fulfilment/v2' }],
  paths: {
    '/orders': { [M]: { operationId: 'putOrders', responses: { ...resp('400', 'Documented') } } },
    '/orders/{orderId}': { [M]: { operationId: 'putOrdersOrderId', responses: { ...resp('404', 'Documented') } } },
    '/orders/{orderId}/lines': { [M]: { operationId: 'putOrdersOrderIdLines', responses: { ...resp('2XX', 'Documented') } } },
    '/internal/health': { [M]: { operationId: 'putInternalHealth', responses: { ...resp('503', 'Documented') } } },
    '/v2/health': { [M]: { operationId: 'putV2Health', responses: { ...resp('default', 'Documented') } } },
    '/health': { [M]: { operationId: 'putHealth', responses: { ...resp('500', 'Documented') } } },
    '/status': { [M]: { operationId: 'putStatus', responses: { ...resp('500', 'Documented') } } },
    '/another': { [M]: { operationId: 'putAnother', responses: { ...resp('503', 'Documented') } } },
    '/admin/audit': { [M]: { operationId: 'putAdminAudit', responses: { ...resp('403', 'Documented'), ...resp('409', 'Documented') } } },
  },
};
