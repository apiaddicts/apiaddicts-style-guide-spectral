const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: { type: 'object' } } } } });
const M = 'post';

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Order Fulfilment API', version: '2.0.0' },
  servers: [{ url: 'https://api.fulfilment.example.com/fulfilment/v2' }],
  paths: {
    '/orders': { [M]: { operationId: 'postOrders', responses: { ...resp('201', 'Ok'), ...resp('400', 'Documented') } } },
    '/orders/{orderId}': { [M]: { operationId: 'postOrdersOrderId', responses: { ...resp('201', 'Ok'), ...resp('404', 'Documented') } } },
    '/orders/{orderId}/lines': { [M]: { operationId: 'postOrdersOrderIdLines', responses: { ...resp('201', 'Ok'), ...resp('2XX', 'Documented') } } },
    '/internal/health': { [M]: { operationId: 'postInternalHealth', responses: { ...resp('201', 'Ok'), ...resp('503', 'Documented') } } },
    '/v2/health': { [M]: { operationId: 'postV2Health', responses: { ...resp('201', 'Ok'), ...resp('default', 'Documented') } } },
    '/health': { [M]: { operationId: 'postHealth', responses: { ...resp('201', 'Ok'), ...resp('500', 'Documented') } } },
    '/status': { [M]: { operationId: 'postStatus', responses: { ...resp('201', 'Ok'), ...resp('500', 'Documented') } } },
    '/another': { [M]: { operationId: 'postAnother', responses: { ...resp('201', 'Ok'), ...resp('503', 'Documented') } } },
    '/admin/audit': { [M]: { operationId: 'postAdminAudit', responses: { ...resp('201', 'Ok'), ...resp('403', 'Documented'), ...resp('409', 'Documented') } } },
  },
};
