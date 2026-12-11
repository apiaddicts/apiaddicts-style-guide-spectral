const resp = (code, description) => ({ [code]: { description, schema: { type: 'object' } } });
const M = 'delete';

module.exports = {
  swagger: '2.0',
  info: { title: 'Order Fulfilment API', version: '2.0.0' },
  host: 'api.fulfilment.example.com',
  basePath: '/fulfilment/v2',
  paths: {
    '/orders': { [M]: { operationId: 'deleteOrders', responses: { ...resp('400', 'Documented') } } },
    '/orders/{orderId}': { [M]: { operationId: 'deleteOrdersOrderId', responses: { ...resp('404', 'Documented') } } },
    '/orders/{orderId}/lines': { [M]: { operationId: 'deleteOrdersOrderIdLines', responses: { ...resp('409', 'Documented') } } },
    '/internal/health': { [M]: { operationId: 'deleteInternalHealth', responses: { ...resp('503', 'Documented') } } },
    '/v2/health': { [M]: { operationId: 'deleteV2Health', responses: { ...resp('default', 'Documented') } } },
    '/health': { [M]: { operationId: 'deleteHealth', responses: { ...resp('500', 'Documented') } } },
    '/status': { [M]: { operationId: 'deleteStatus', responses: { ...resp('500', 'Documented') } } },
    '/another': { [M]: { operationId: 'deleteAnother', responses: { ...resp('503', 'Documented') } } },
    '/admin/audit': { [M]: { operationId: 'deleteAdminAudit', responses: { ...resp('403', 'Documented'), ...resp('409', 'Documented') } } },
  },
};
