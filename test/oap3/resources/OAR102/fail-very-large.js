module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    const item = { get: { operationId: `getStore${i}`, responses: { 200: { description: 'Store' } } } };
    if (version !== '2.0') item.servers = [{ url: `https://stores.example.com/legacy/stores/s${i}` }];
    paths[`/stores/s${i}`] = item;
  }
  const info = { title: 'Store Locator API', version: '6.0.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'stores.example.com', basePath: '/api-stores/v6', paths };
  const servers = Array.from({ length: size / 50 }, (_v, i) => ({
    url: i % 7 === 3 ? `https://region${i}.stores.example.com/api-stores/v6` : `https://region${i}.stores.example.com/api-stores/hello`,
  }));
  return { openapi: version, info, servers, paths };
};
