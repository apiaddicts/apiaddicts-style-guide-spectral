const response = (description) => ({ description });

module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    const responses = { 200: response('Shelf'), 400: response('Bad request'), 404: response('Not found'), 500: response('Error'), 503: response('Unavailable') };
    if (i % 9 === 4) delete responses[503];
    const item = { get: { responses } };
    if (i % 10 === 7) item.post = { responses: { 201: response('Created'), 400: response('Bad request'), 404: response('Not found'), 415: response('Unsupported'), 500: response('Error'), 503: response('Unavailable') } };
    paths[`/stores/{storeId}/shelf${i}`] = item;
  }
  const info = { title: 'Store Shelves API', version: '5.0.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'api.shelves.example.com', basePath: '/shelves/v5', paths };
  return { openapi: version, info, servers: [{ url: 'https://api.shelves.example.com/shelves/v5' }], paths };
};
