const described = { description: 'Ok' };
const ref = (name) => ({ $ref: `#/components/responses/${name}` });
const responses = (names) => Object.fromEntries(names.map((name) => [name, described]));

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Shipment Tracking API', version: '4.0.0' },
  servers: [{ url: 'https://api.logistics.example.com/tracking/v4' }],
  paths: {
    '/shipments': {
      post: {
        operationId: 'createShipment',
        responses: { 201: { $ref: '#/components/responses/ShipmentCreated', summary: 'Created', description: 'Shipment created' } },
      },
    },
    '/labels': { $ref: '#/components/pathItems/Labels' },
    '/carriers': {
      get: { operationId: 'listCarriers', responses: { 200: ref('CarrierListResponse') } },
      query: { operationId: 'searchCarriers', responses: { 200: ref('notAnOperation') } },
      additionalOperations: { COPY: { operationId: 'copyCarrier', responses: { 201: ref('notAnOperation') } } },
    },
    '/shipments/{shipmentId}': {
      $ref: '#/components/pathItems/Shipment',
      put: { operationId: 'updateShipment', responses: { 200: ref('ShipmentUpdated') } },
    },
  },
  webhooks: {
    shipmentDelivered: { post: { operationId: 'shipmentDelivered', responses: { 200: ref('DeliveryAck') } } },
    shipmentUpdated: { $ref: '#/components/pathItems/ShipmentStatus' },
  },
  components: {
    responses: {
      ...responses(['ShipmentCreated', 'CarrierListResponse', 'notAnOperation', 'ShipmentUpdated', 'DeliveryAck', 'LabelFile', 'LabelPrintResponse']),
      ...responses(['ShipmentPatched', 'StatusAck', 'UnreferencedResult']),
      carrierAlias: { $ref: '#/components/responses/CarrierListResponse', description: 'Carrier alias' },
      labelAliasResponse: ref('LabelFile'),
    },
    pathItems: {
      Labels: {
        get: { operationId: 'getLabel', responses: { 200: ref('LabelFile') } },
        put: { operationId: 'printLabel', responses: { 200: ref('LabelPrintResponse') } },
      },
      Shipment: { patch: { operationId: 'patchShipment', responses: { 200: ref('ShipmentPatched') } } },
      ShipmentStatus: { post: { operationId: 'shipmentStatus', responses: { 200: ref('StatusAck') } } },
      Unreferenced: { post: { operationId: 'unreferenced', responses: { 200: ref('UnreferencedResult') } } },
    },
  },
};
