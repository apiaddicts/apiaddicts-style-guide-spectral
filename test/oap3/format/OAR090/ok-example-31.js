const described = { description: 'Ok' };
const ref = (name) => ({ $ref: `#/components/responses/${name}` });
const responses = (names) => Object.fromEntries(names.map((name) => [name, described]));

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Shipment Tracking API', version: '4.0.0' },
  $self: 'https://api.logistics.example.com/tracking/openapi.yaml',
  servers: [{ url: 'https://api.logistics.example.com/tracking/v4' }],
  paths: {
    '/shipments': {
      post: {
        operationId: 'createShipment',
        responses: { 201: { $ref: '#/components/responses/ShipmentCreatedResponse', summary: 'Created', description: 'Shipment created' } },
      },
    },
    '/labels': { $ref: '#/components/pathItems/Labels' },
    '/carriers': {
      get: { operationId: 'listCarriers', responses: { 200: ref('CarrierListResponse') } },
      query: { operationId: 'searchCarriers', responses: { 200: ref('SearchResult') } },
      additionalOperations: { COPY: { operationId: 'copyCarrier', responses: { 201: ref('CopyResult') } } },
    },
    '/audit': {
      get: {
        operationId: 'audit',
        responses: { 200: { $ref: 'https://api.logistics.example.com/tracking/openapi.yaml#/components/responses/AuditResponse' } },
      },
    },
  },
  webhooks: {
    shipmentDelivered: { post: { operationId: 'shipmentDelivered', responses: { 200: ref('DeliveryAckResponse') } } },
    shipmentUpdated: { $ref: '#/components/pathItems/ShipmentStatus' },
  },
  components: {
    responses: {
      ...responses(['ShipmentCreatedResponse', 'CarrierListResponse', 'SearchResult', 'CopyResult', 'DeliveryAckResponse', 'LabelResponse']),
      ...responses(['StatusResponse', 'UnreferencedResponse', 'AuditResponse']),
      carrierAliasResponse: { $ref: '#/components/responses/CarrierListResponse', summary: 'Carrier alias' },
    },
    pathItems: {
      Labels: { get: { operationId: 'getLabel', responses: { 200: ref('LabelResponse') } } },
      ShipmentStatus: { post: { operationId: 'shipmentStatus', responses: { 200: ref('StatusResponse') } } },
      Unreferenced: { post: { operationId: 'unreferenced', responses: { 200: ref('UnreferencedResponse') } } },
    },
  },
};
