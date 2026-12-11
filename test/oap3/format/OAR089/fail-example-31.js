const ok = { 200: { description: 'Ok' } };
const body = { content: { 'application/json': { schema: { type: 'object' } } } };
const bodies = (names) => Object.fromEntries(names.map((name) => [name, body]));

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Shipment Tracking API', version: '4.0.0' },
  servers: [{ url: 'https://api.logistics.example.com/tracking/v4' }],
  paths: {
    '/shipments': {
      post: {
        operationId: 'createShipment',
        requestBody: { $ref: '#/components/requestBodies/ShipmentRequest', summary: 'New shipment', description: 'Shipment to create' },
        responses: ok,
      },
    },
    '/labels': { $ref: '#/components/pathItems/Labels' },
    '/carriers': {
      post: { operationId: 'createCarrier', requestBody: { $ref: '#/components/requestBodies/CarrierBody' }, responses: ok },
      query: { operationId: 'searchCarriers', requestBody: { $ref: '#/components/requestBodies/notAnOperation' }, responses: ok },
      additionalOperations: { COPY: { operationId: 'copyCarrier', requestBody: { $ref: '#/components/requestBodies/notAnOperation' }, responses: ok } },
    },
    '/shipments/{shipmentId}': {
      $ref: '#/components/pathItems/Shipment',
      put: { operationId: 'updateShipment', requestBody: { $ref: '#/components/requestBodies/ShipmentUpdate' }, responses: ok },
    },
  },
  webhooks: {
    shipmentDelivered: { post: { operationId: 'shipmentDelivered', requestBody: { $ref: '#/components/requestBodies/DeliveryEvent' }, responses: ok } },
    shipmentUpdated: { $ref: '#/components/pathItems/ShipmentUpdated' },
  },
  components: {
    requestBodies: {
      ...bodies(['ShipmentRequest', 'CarrierBody', 'notAnOperation', 'ShipmentUpdate', 'DeliveryEvent', 'LabelRequest', 'LabelPrintBody']),
      ...bodies(['ShipmentPatch', 'StatusEvent', 'UnreferencedRequest']),
      carrierAlias: { $ref: '#/components/requestBodies/CarrierBody', description: 'Carrier alias' },
      labelAliasBody: { $ref: '#/components/requestBodies/LabelRequest' },
    },
    pathItems: {
      Labels: {
        post: { operationId: 'createLabel', requestBody: { $ref: '#/components/requestBodies/LabelRequest' }, responses: ok },
        put: { operationId: 'printLabel', requestBody: { $ref: '#/components/requestBodies/LabelPrintBody' }, responses: ok },
      },
      Shipment: { patch: { operationId: 'patchShipment', requestBody: { $ref: '#/components/requestBodies/ShipmentPatch' }, responses: ok } },
      ShipmentUpdated: { post: { operationId: 'shipmentUpdated', requestBody: { $ref: '#/components/requestBodies/StatusEvent' }, responses: ok } },
      Unreferenced: { post: { operationId: 'unreferenced', requestBody: { $ref: '#/components/requestBodies/UnreferencedRequest' }, responses: ok } },
    },
  },
};
