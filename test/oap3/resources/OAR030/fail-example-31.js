const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: ['object', 'null'] } } } } };

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Shipment Events', version: '4.0.0' },
  webhooks: {
    shipmentDelivered: { post: { operationId: 'shipmentDelivered', responses: ok } },
    status: { get: { operationId: 'statusWebhook', responses: ok } },
  },
  components: {
    pathItems: {
      ServiceStatus: { get: { operationId: 'getStatus', responses: ok } },
    },
  },
};
