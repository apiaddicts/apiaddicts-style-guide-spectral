module.exports = {
  swagger: '2.0',
  info: { title: 'Library Catalog API', version: '1.0.0' },
  paths: {
    '/resources': {
      get: { responses: { 200: { description: 'Ok' } } },
      put: { responses: { 200: { description: 'Not recommended on a collection' } } },
    },
    '/resources/{resourceId}': {
      get: { responses: { 200: { description: 'Ok' } } },
      post: { responses: { 200: { description: 'Not recommended on an element' } } },
    },
  },
};
