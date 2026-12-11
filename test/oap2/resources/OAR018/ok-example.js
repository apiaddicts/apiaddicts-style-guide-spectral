module.exports = {
  swagger: '2.0',
  info: { title: 'Library Catalog API', version: '1.0.0' },
  paths: {
    '/resources': {
      get: { responses: { 200: { description: 'Ok' } } },
      post: { responses: { 201: { description: 'Created' } } },
    },
    '/resources/{resourceId}': {
      get: { responses: { 200: { description: 'Ok' } } },
      put: { responses: { 200: { description: 'Ok' } } },
    },
  },
};
