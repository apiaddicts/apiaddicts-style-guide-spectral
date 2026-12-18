const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: { type: 'object' } } } } });
const M = 'delete';

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Fulfilment API', version: '2.0.0' },
  servers: [{ url: 'https://api.fulfilment.example.com/fulfilment/v2' }],
  paths: {
    '/orders': { [M]: { operationId: 'deleteOrders', responses: { ...resp('204', 'Ok'), ...resp('400', 'Documented') } } },
    '/orders/{orderId}': { [M]: { operationId: 'deleteOrdersOrderId', responses: { ...resp('204', 'Ok'), ...resp('404', 'Documented') } } },
    '/orders/{orderId}/lines': { [M]: { operationId: 'deleteOrdersOrderIdLines', responses: { ...resp('204', 'Ok'), ...resp('2XX', 'Documented') } } },
    '/internal/health': { [M]: { operationId: 'deleteInternalHealth', responses: { ...resp('204', 'Ok'), ...resp('503', 'Documented') } } },
    '/v2/health': { [M]: { operationId: 'deleteV2Health', responses: { ...resp('204', 'Ok'), ...resp('default', 'Documented') } } },
    '/health': { [M]: { operationId: 'deleteHealth', responses: { ...resp('204', 'Ok'), ...resp('500', 'Documented') } } },
    '/status': { [M]: { operationId: 'deleteStatus', responses: { ...resp('204', 'Ok'), ...resp('500', 'Documented') } } },
    '/another': { [M]: { operationId: 'deleteAnother', responses: { ...resp('204', 'Ok'), ...resp('503', 'Documented') } } },
    '/admin/audit': { [M]: { operationId: 'deleteAdminAudit', responses: { ...resp('204', 'Ok'), ...resp('403', 'Documented'), ...resp('409', 'Documented') } } },
  },
};
