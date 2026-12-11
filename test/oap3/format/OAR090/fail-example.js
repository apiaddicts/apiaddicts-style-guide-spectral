const json = (schema) => ({ 'application/json': { schema: { $ref: `#/components/schemas/${schema}` } } });
const response = (description, schema = 'Reservation') => ({ description, content: json(schema) });
const ref = (name) => ({ $ref: `#/components/responses/${name}` });

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Hotel Reservations API', version: '5.0.0' },
  servers: [{ url: 'https://api.hotels.example.com/reservations/v5' }],
  paths: {
    '/reservations': {
      get: { operationId: 'listReservations', responses: { 200: ref('ReservationList'), default: ref('ErrorResponse') } },
      post: {
        operationId: 'createReservation',
        responses: { 201: ref('ReservationCreatedResponse'), '4XX': ref('ClientError') },
        callbacks: {
          reservationConfirmed: {
            '{$request.body#/callbackUrl}': { post: { operationId: 'reservationConfirmed', responses: { 200: ref('CallbackAck') } } },
          },
        },
      },
    },
    '/reservations/{reservationId}': {
      get: { operationId: 'getReservation', responses: { 200: { $ref: 'common.yaml#/components/responses/Reservation' } } },
      put: { operationId: 'updateReservation', responses: { 200: { $ref: './responses/reservationUpdated.yaml' } } },
      patch: { operationId: 'patchReservation', responses: { 200: ref('ReservationResponse') } },
      delete: { operationId: 'cancelReservation', responses: { 204: ref('NoContent') } },
      head: { operationId: 'reservationHead', responses: { 200: ref('HeadResponse') } },
      options: { operationId: 'reservationOptions', responses: { 200: ref('optionsresponse') } },
      trace: { operationId: 'traceReservation', responses: { 200: ref('TraceResult') } },
    },
    '/guests': {
      post: { operationId: 'createGuest', responses: { 201: response('Created', 'Guest'), 409: ref('GuestConflictAlias') } },
    },
  },
  components: {
    schemas: {
      Reservation: { type: 'object', properties: { id: { type: 'string' } } },
      Guest: { type: 'object', properties: { name: { type: 'string' } } },
      Error: { type: 'object', properties: { code: { type: 'string' } } },
    },
    responses: {
      ReservationList: response('Reservations'),
      ErrorResponse: response('Error', 'Error'),
      ReservationCreatedResponse: response('Created'),
      ClientError: response('Client error', 'Error'),
      CallbackAck: { description: 'Acknowledged' },
      ReservationResponse: response('Reservation'),
      NoContent: { description: 'No content' },
      HeadResponse: { description: 'Headers only' },
      optionsresponse: { description: 'Allowed methods' },
      TraceResult: { description: 'Trace' },
      GuestConflict: response('Conflict', 'Error'),
      NotFoundResponse: response('Not found', 'Error'),
      AuditAck: { description: 'Audit received' },
      GuestConflictAlias: ref('GuestConflict'),
      NotFoundAliasResponse: ref('NotFoundResponse'),
    },
    callbacks: {
      AuditEvent: {
        '{$request.body#/auditUrl}': { post: { operationId: 'auditEvent', responses: { 202: ref('AuditAck') } } },
      },
    },
  },
};
