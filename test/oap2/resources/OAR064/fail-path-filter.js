const resp = (code, description) => ({ [code]: { description, schema: { type: 'object' } } });
const M = 'patch';

module.exports = {
  swagger: '2.0',
  info: { title: 'Order Fulfilment API', version: '2.0.0' },
  host: 'api.fulfilment.example.com',
  basePath: '/fulfilment/v2',
  paths: {
    '/orders': { [M]: { operationId: 'patchOrders', responses: { ...resp('400', 'Documented') } } },
    '/orders/{orderId}': { [M]: { operationId: 'patchOrdersOrderId', responses: { ...resp('404', 'Documented') } } },
    '/orders/{orderId}/lines': { [M]: { operationId: 'patchOrdersOrderIdLines', responses: { ...resp('409', 'Documented') } } },
    '/internal/health': { [M]: { operationId: 'patchInternalHealth', responses: { ...resp('503', 'Documented') } } },
    '/v2/health': { [M]: { operationId: 'patchV2Health', responses: { ...resp('default', 'Documented') } } },
    '/health': { [M]: { operationId: 'patchHealth', responses: { ...resp('500', 'Documented') } } },
    '/status': { [M]: { operationId: 'patchStatus', responses: { ...resp('500', 'Documented') } } },
    '/another': { [M]: { operationId: 'patchAnother', responses: { ...resp('503', 'Documented') } } },
    '/admin/audit': { [M]: { operationId: 'patchAdminAudit', responses: { ...resp('403', 'Documented'), ...resp('409', 'Documented') } } },
  },
};
