const ref = (name) => ({ $ref: `#/responses/${name}` });
const schemaOf = (description, name) => ({ description, schema: { $ref: `#/definitions/${name}` } });

module.exports = {
  swagger: '2.0',
  info: { title: 'Car Rental API', version: '3.0.0' },
  host: 'api.rental.example.com',
  basePath: '/rental/v3',
  produces: ['application/json'],
  paths: {
    '/cars': {
      get: { operationId: 'listCars', responses: { 200: ref('CarList'), default: ref('ErrorResponse') } },
      post: {
        operationId: 'createCar',
        parameters: [{ in: 'body', name: 'car', schema: { $ref: '#/definitions/Car' } }],
        responses: {
          201: schemaOf('Created', 'Car'),
          400: schemaOf('Bad request', 'ValidationErrorResponse'),
          409: { $ref: 'common.yaml#/responses/Conflict' },
        },
      },
    },
    '/cars/{carId}': {
      get: { operationId: 'getCar', responses: { 200: { description: 'Car', schema: { $ref: 'definitions.yaml#/CarDetail' } } } },
      put: { operationId: 'updateCar', responses: { 200: { $ref: './responses/carUpdated.yaml' } } },
      patch: { operationId: 'patchCar', responses: { 200: ref('CarResponse') } },
      delete: { operationId: 'deleteCar', responses: { 204: ref('NoContent') } },
      head: { operationId: 'carHead', responses: { 200: ref('HeadResponse') } },
      options: { operationId: 'carOptions', responses: { 200: ref('optionsresponse') } },
    },
    '/bookings': {
      get: {
        operationId: 'listBookings',
        responses: {
          200: { description: 'Bookings', schema: { type: 'array', items: { $ref: '#/definitions/Booking' } } },
          404: ref('NotFoundResponse'),
        },
      },
    },
  },
  definitions: {
    Car: { type: 'object', properties: { plate: { type: 'string' } } },
    ValidationErrorResponse: { type: 'object', properties: { errors: { type: 'array', items: { type: 'string' } } } },
    Booking: { type: 'object', properties: { id: { type: 'string' } } },
    Error: { type: 'object', properties: { code: { type: 'string' } } },
  },
  responses: {
    CarList: { description: 'Cars', schema: { type: 'array', items: { $ref: '#/definitions/Car' } } },
    ErrorResponse: { description: 'Error', schema: { type: 'object' } },
    CarResponse: { description: 'Car' },
    NoContent: { description: 'No content' },
    HeadResponse: { description: 'Headers only' },
    optionsresponse: { description: 'Allowed methods' },
    NotFoundResponse: schemaOf('Not found', 'Error'),
    GoneNotice: { description: 'Gone' },
    GoneAlias: ref('NotFoundResponse'),
    Expired: ref('GoneNotice'),
  },
};
