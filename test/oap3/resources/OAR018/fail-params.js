const operation = (summary) => ({ summary, responses: { 200: { description: 'Ok', content: { 'application/json': { schema: { type: 'object' } } } } } });

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Library Catalog API', version: '4.1.0' },
  servers: [{ url: 'https://api.library.example.com/catalog/v4' }],
  paths: {
    '/books': {
      get: operation('GET /books'),
      post: operation('POST /books'),
      put: operation('PUT /books'),
      head: operation('HEAD /books'),
      trace: operation('TRACE /books'),
    },
    '/books/{bookId}': {
      get: operation('GET /books/{bookId}'),
      put: operation('PUT /books/{bookId}'),
      patch: operation('PATCH /books/{bookId}'),
      delete: operation('DELETE /books/{bookId}'),
      post: operation('POST /books/{bookId}'),
      options: operation('OPTIONS /books/{bookId}'),
      trace: operation('TRACE /books/{bookId}'),
    },
    '/books/{bookId}/copies': {
      get: operation('GET /books/{bookId}/copies'),
      post: operation('POST /books/{bookId}/copies'),
      delete: operation('DELETE /books/{bookId}/copies'),
    },
    '/books/{bookId}/copies/{copyId}': {
      get: operation('GET /books/{bookId}/copies/{copyId}'),
      put: operation('PUT /books/{bookId}/copies/{copyId}'),
    },
    '/books/{bookId}/copies/{copyId}/loans/{loanId}': {
      delete: operation('DELETE /books/{bookId}/copies/{copyId}/loans/{loanId}'),
    },
    '/books/get': {
      post: operation('POST /books/get'),
    },
    '/books/archive': {
      post: operation('POST /books/archive'),
      get: operation('GET /books/archive'),
    },
    '/books:search': {
      get: operation('GET /books:search'),
    },
    '/authors/me': {
      get: operation('GET /authors/me'),
      patch: operation('PATCH /authors/me'),
    },
    '/authors/me/books/me': {
      get: operation('GET /authors/me/books/me'),
    },
    '/catalog/sections/shelves': {
      get: operation('GET /catalog/sections/shelves'),
    },
    '/status': {
      get: operation('GET /status'),
    },
    'x-internal-routes': { get: operation('Extension keys are not paths') },
  },
};
