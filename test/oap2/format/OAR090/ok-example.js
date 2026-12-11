const ref = (name) => ({ $ref: `#/responses/${name}` });

module.exports = {
  swagger: '2.0',
  info: { title: 'Car Rental API', version: '3.0.0' },
  host: 'api.rental.example.com',
  basePath: '/rental/v3',
  produces: ['application/json'],
  paths: {
    '/cars': {
      get: {
        operationId: 'listCars',
        parameters: [{ $ref: '#/parameters/limit' }],
        responses: {
          200: {
            description: 'Cars',
            headers: { 'X-Rate-Limit': { type: 'integer' } },
            schema: { type: 'array', items: { $ref: '#/definitions/Car' } },
            examples: { 'application/json': [{ plate: '1234ABC' }] },
          },
          default: ref('ErrorResponse'),
          'x-cache': { $ref: '#/x-responses/Cached' },
        },
      },
      post: {
        operationId: 'createCar',
        parameters: [{ in: 'body', name: 'car', schema: { $ref: '#/definitions/Car' } }],
        responses: { 201: { description: 'Created', schema: { $ref: '#/definitions/CarResponse' } } },
      },
      trace: { operationId: 'traceCars', responses: { 200: ref('TraceResult') } },
      'x-draft-operation': { responses: { 200: ref('DraftResult') } },
    },
    '/cars/{carId}': {
      get: {
        operationId: 'getCar',
        responses: { 200: { description: 'Car', schema: { allOf: [{ $ref: '#/definitions/Car' }] } } },
      },
    },
    'x-internal': { get: { responses: { 200: ref('InternalResult') } } },
  },
  'x-responses': { Cached: { description: 'Cached' }, Alias: ref('DraftResult') },
  parameters: { limit: { name: 'limit', in: 'query', type: 'integer' } },
  definitions: {
    Car: { type: 'object', properties: { plate: { type: 'string' }, schema: { $ref: '#/definitions/Plate' }, responses: { $ref: '#/definitions/Plate' } } },
    CarResponse: { type: 'object', properties: { car: { $ref: '#/definitions/Car' } } },
    Plate: { type: 'string' },
  },
  responses: {
    ErrorResponse: { description: 'Error' },
    NotFoundResponse: { description: 'Not found', schema: { type: 'object' } },
    GoneResponse: ref('NotFoundResponse'),
    TraceResult: { description: 'Trace' },
    DraftResult: { description: 'Draft' },
    InternalResult: { description: 'Internal' },
  },
};
