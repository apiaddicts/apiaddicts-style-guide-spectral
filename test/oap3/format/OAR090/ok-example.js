const ref = (name) => ({ $ref: `#/components/responses/${name}` });

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Hotel Reservations API', version: '5.0.0' },
  servers: [{ url: 'https://api.hotels.example.com/reservations/v5' }],
  paths: {
    '/reservations': {
      get: {
        operationId: 'listReservations',
        parameters: [{ $ref: '#/components/parameters/limit' }],
        responses: {
          200: {
            description: 'Reservations',
            headers: { 'X-Rate-Limit': { $ref: '#/components/headers/RateLimit' } },
            content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Reservation' } } } },
            links: { GetGuest: { $ref: '#/components/links/GetGuest' } },
          },
          default: ref('ErrorResponse'),
          'x-cache': { $ref: '#/x-responses/Cached' },
        },
      },
      post: {
        operationId: 'createReservation',
        requestBody: { $ref: '#/components/requestBodies/ReservationBody' },
        responses: {
          201: { description: 'Created', schema: { $ref: '#/components/schemas/Reservation' } },
          400: ref('BadRequestResponse'),
        },
        callbacks: {
          reservationConfirmed: {
            '{$request.body#/callbackUrl}': {
              post: { operationId: 'reservationConfirmed', responses: { 200: ref('CallbackAckResponse') } },
              'x-retry': { responses: { 200: ref('RetryAck') } },
            },
          },
        },
      },
      query: { operationId: 'searchReservations', responses: { 200: ref('SearchResult') } },
      additionalOperations: { COPY: { operationId: 'copyReservation', responses: { 201: ref('CopyResult') } } },
      'x-draft-operation': { responses: { 200: ref('DraftResult') } },
    },
    '/guests': {
      get: {
        operationId: 'listGuests',
        responses: { 200: { description: 'Guests', content: { 'application/json': { schema: { $ref: '#/components/schemas/GuestList' } } } } },
      },
    },
    'x-internal': { get: { responses: { 200: ref('InternalResult') } } },
  },
  webhooks: { reservationCancelled: { post: { responses: { 200: ref('WebhookAck') } } } },
  'x-responses': { Cached: { description: 'Cached' }, Alias: ref('DraftResult') },
  components: {
    schemas: {
      Reservation: { type: 'object', properties: { responses: { $ref: '#/components/schemas/GuestList' } } },
      GuestList: { type: 'array', items: { type: 'string' } },
    },
    parameters: { limit: { name: 'limit', in: 'query', schema: { type: 'integer' } } },
    headers: { RateLimit: { schema: { type: 'integer' } } },
    links: { GetGuest: { operationId: 'getGuest' } },
    requestBodies: { ReservationBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/Reservation' } } } } },
    responses: {
      ErrorResponse: { description: 'Error' },
      BadRequestResponse: { description: 'Bad request' },
      CallbackAckResponse: { description: 'Acknowledged' },
      NotFoundResponse: { description: 'Not found' },
      NotFoundAliasResponse: ref('NotFoundResponse'),
      RetryAck: { description: 'Retry' },
      SearchResult: { description: 'Search' },
      CopyResult: { description: 'Copy' },
      DraftResult: { description: 'Draft' },
      InternalResult: { description: 'Internal' },
      WebhookAck: { description: 'Webhook' },
      ArchiveResult: { description: 'Archive' },
    },
    pathItems: { Archive: { post: { responses: { 200: ref('ArchiveResult') } } } },
  },
};
