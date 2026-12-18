const nullable = (type) => ({ type: [type, 'null'] });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } };

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Shipment Tracking API', version: '4.0.0' },
  servers: [{ url: 'https://api.shipments.example.com/v4' }],
  paths: {
    '/shipments': { get: { operationId: 'listShipments', parameters: [{ name: 'carrier', in: 'query', schema: nullable('string') }], responses: ok } },
    '/status': { $ref: '#/components/pathItems/ServiceStatus' },
    '/health': { $ref: '#/components/pathItems/Health' },
  },
  webhooks: {
    shipmentDelivered: { post: { operationId: 'shipmentDelivered', responses: ok } },
  },
  components: {
    pathItems: {
      ServiceStatus: { summary: 'Service status', get: { operationId: 'getStatus', responses: ok } },
      Health: { $ref: '#/components/pathItems/HealthCheck' },
      HealthCheck: { head: { operationId: 'headHealth', responses: { 200: { description: 'Ok' } } } },
    },
  },
};
