const resp = (code, description) => ({ [code]: { description, schema: { type: 'object' } } });
const M = 'post';

module.exports = {
  swagger: '2.0',
  info: { title: 'Order Fulfilment API', version: '2.0.0' },
  host: 'api.fulfilment.example.com',
  basePath: '/fulfilment/v2',
  paths: {
    '/orders': { [M]: { operationId: 'postOrders', responses: { ...resp('400', 'Documented') } } },
    '/orders/{orderId}': { [M]: { operationId: 'postOrdersOrderId', responses: { ...resp('404', 'Documented') } } },
    '/orders/{orderId}/lines': { [M]: { operationId: 'postOrdersOrderIdLines', responses: { ...resp('409', 'Documented') } } },
    '/internal/health': { [M]: { operationId: 'postInternalHealth', responses: { ...resp('503', 'Documented') } } },
    '/v2/health': { [M]: { operationId: 'postV2Health', responses: { ...resp('default', 'Documented') } } },
    '/health': { [M]: { operationId: 'postHealth', responses: { ...resp('500', 'Documented') } } },
    '/status': { [M]: { operationId: 'postStatus', responses: { ...resp('500', 'Documented') } } },
    '/another': { [M]: { operationId: 'postAnother', responses: { ...resp('503', 'Documented') } } },
    '/admin/audit': { [M]: { operationId: 'postAdminAudit', responses: { ...resp('403', 'Documented'), ...resp('409', 'Documented') } } },
  },
};
