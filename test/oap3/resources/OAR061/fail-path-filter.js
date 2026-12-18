const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: { type: 'object' } } } } });
const M = 'get';

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Fulfilment API', version: '2.0.0' },
  servers: [{ url: 'https://api.fulfilment.example.com/fulfilment/v2' }],
  paths: {
    '/orders': { [M]: { operationId: 'getOrders', responses: { ...resp('400', 'Documented') } } },
    '/orders/{orderId}': { [M]: { operationId: 'getOrdersOrderId', responses: { ...resp('404', 'Documented') } } },
    '/orders/{orderId}/lines': { [M]: { operationId: 'getOrdersOrderIdLines', responses: { ...resp('2XX', 'Documented') } } },
    '/internal/health': { [M]: { operationId: 'getInternalHealth', responses: { ...resp('503', 'Documented') } } },
    '/v2/health': { [M]: { operationId: 'getV2Health', responses: { ...resp('default', 'Documented') } } },
    '/health': { [M]: { operationId: 'getHealth', responses: { ...resp('500', 'Documented') } } },
    '/status': { [M]: { operationId: 'getStatus', responses: { ...resp('500', 'Documented') } } },
    '/another': { [M]: { operationId: 'getAnother', responses: { ...resp('503', 'Documented') } } },
    '/admin/audit': { [M]: { operationId: 'getAdminAudit', responses: { ...resp('403', 'Documented'), ...resp('409', 'Documented') } } },
  },
};
