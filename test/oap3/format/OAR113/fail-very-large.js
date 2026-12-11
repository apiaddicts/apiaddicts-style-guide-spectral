const F = 'x-custom-example';

module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    const response = { description: 'Archived document' };
    const operation = { responses: { 200: response, 404: { description: 'Not found' } } };
    const item = { get: operation };
    if (i % 4 === 0) item[F] = 'path level';
    else if (i % 4 === 1) operation[F] = 'operation level';
    else if (i % 4 === 2) response[F] = 'response level';
    paths[`/archive/documents/d${i}`] = item;
  }
  const info = { title: 'Document Archive API', version: '6.0.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'api.archive.example.com', basePath: '/archive/v6', paths };
  return { openapi: version, info, servers: [{ url: 'https://api.archive.example.com/archive/v6' }], paths };
};
