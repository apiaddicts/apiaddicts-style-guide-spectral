const operation = (summary) => ({ summary, responses: { 200: { description: 'Ok' } } });

module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    const item = { get: operation(`List shelf ${i}`), post: operation(`Add to shelf ${i}`) };
    if (i % 13 === 6) item.put = operation(`Replace shelf ${i}`);
    if (version !== '2.0' && i % 7 === 3) item.trace = operation(`Trace shelf ${i}`);
    paths[`/stores/{storeId}/shelf${i}`] = item;
  }
  const info = { title: 'Store Shelves API', version: '5.0.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'api.shelves.example.com', basePath: '/shelves/v5', paths };
  return { openapi: version, info, servers: [{ url: 'https://api.shelves.example.com/shelves/v5' }], paths };
};
