const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: { type: 'object' } } } } });
const M = 'patch';

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Fulfilment API', version: '2.0.0' },
  servers: [{ url: 'https://api.fulfilment.example.com/fulfilment/v2' }],
  paths: {
    '/orders': { [M]: { operationId: 'patchOrders', responses: { ...resp('200', 'Ok'), ...resp('400', 'Documented') } } },
    '/orders/{orderId}': { [M]: { operationId: 'patchOrdersOrderId', responses: { ...resp('200', 'Ok'), ...resp('404', 'Documented') } } },
    '/orders/{orderId}/lines': { [M]: { operationId: 'patchOrdersOrderIdLines', responses: { ...resp('200', 'Ok'), ...resp('2XX', 'Documented') } } },
    '/internal/health': { [M]: { operationId: 'patchInternalHealth', responses: { ...resp('200', 'Ok'), ...resp('503', 'Documented') } } },
    '/v2/health': { [M]: { operationId: 'patchV2Health', responses: { ...resp('200', 'Ok'), ...resp('default', 'Documented') } } },
    '/health': { [M]: { operationId: 'patchHealth', responses: { ...resp('200', 'Ok'), ...resp('500', 'Documented') } } },
    '/status': { [M]: { operationId: 'patchStatus', responses: { ...resp('200', 'Ok'), ...resp('500', 'Documented') } } },
    '/another': { [M]: { operationId: 'patchAnother', responses: { ...resp('200', 'Ok'), ...resp('503', 'Documented') } } },
    '/admin/audit': { [M]: { operationId: 'patchAdminAudit', responses: { ...resp('200', 'Ok'), ...resp('403', 'Documented'), ...resp('409', 'Documented') } } },
  },
};
