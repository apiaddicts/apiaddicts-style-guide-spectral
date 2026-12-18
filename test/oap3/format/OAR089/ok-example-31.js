const ok = { 200: { description: 'Ok' } };
const body = { content: { 'application/json': { schema: { type: 'object' } } } };
const bodies = (names) => Object.fromEntries(names.map((name) => [name, body]));

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Shipment Tracking API', version: '4.0.0' },
  $self: 'https://api.logistics.example.com/tracking/openapi.yaml',
  servers: [{ url: 'https://api.logistics.example.com/tracking/v4' }],
  paths: {
    '/shipments': {
      post: {
        operationId: 'createShipment',
        requestBody: { $ref: '#/components/requestBodies/ShipmentBody', summary: 'New shipment', description: 'Shipment to create' },
        responses: ok,
      },
    },
    '/labels': { $ref: '#/components/pathItems/Labels' },
    '/carriers': {
      post: { operationId: 'createCarrier', requestBody: { $ref: '#/components/requestBodies/CarrierBody' }, responses: ok },
      query: { operationId: 'searchCarriers', requestBody: { $ref: '#/components/requestBodies/SearchRequest' }, responses: ok },
      additionalOperations: { COPY: { operationId: 'copyCarrier', requestBody: { $ref: '#/components/requestBodies/CopyRequest' }, responses: ok } },
    },
    '/audit': {
      post: {
        operationId: 'audit',
        requestBody: { $ref: 'https://api.logistics.example.com/tracking/openapi.yaml#/components/requestBodies/AuditBody' },
        responses: ok,
      },
    },
  },
  webhooks: {
    shipmentDelivered: { post: { operationId: 'shipmentDelivered', requestBody: { $ref: '#/components/requestBodies/DeliveryBody' }, responses: ok } },
    shipmentUpdated: { $ref: '#/components/pathItems/ShipmentUpdated' },
  },
  components: {
    requestBodies: {
      ...bodies(['ShipmentBody', 'CarrierBody', 'SearchRequest', 'CopyRequest', 'DeliveryBody', 'LabelBody', 'StatusBody', 'UnreferencedBody']),
      carrierAliasBody: { $ref: '#/components/requestBodies/CarrierBody', summary: 'Carrier alias' },
    },
    pathItems: {
      Labels: { post: { operationId: 'createLabel', requestBody: { $ref: '#/components/requestBodies/LabelBody' }, responses: ok } },
      ShipmentUpdated: { post: { operationId: 'shipmentUpdated', requestBody: { $ref: '#/components/requestBodies/StatusBody' }, responses: ok } },
      Unreferenced: { post: { operationId: 'unreferenced', requestBody: { $ref: '#/components/requestBodies/UnreferencedBody' }, responses: ok } },
    },
  },
};
