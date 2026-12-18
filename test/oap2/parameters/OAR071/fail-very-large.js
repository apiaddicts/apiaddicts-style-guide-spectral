const query = (version, name) => (version === '2.0'
  ? { name, in: 'query', type: 'string' }
  : { name, in: 'query', schema: { type: version.startsWith('3.0') ? 'string' : ['string', 'null'] } });

module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    let parameters = [query(version, 'param1'), query(version, 'param2'), query(version, 'param3')];
    if (i % 11 === 5) parameters = undefined;
    else if (i % 17 === 8) parameters = [query(version, 'param1'), query(version, 'param3')];
    paths[`/catalog/products/p${i}`] = {
      get: { ...(parameters ? { parameters } : {}), responses: { 200: { description: 'Products' } } },
      post: { responses: { 201: { description: 'Only GET operations are checked' } } },
    };
  }
  const info = { title: 'Product Catalog API', version: '8.4.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'api.catalog.example.com', basePath: '/catalog/v8', paths };
  return { openapi: version, info, servers: [{ url: 'https://api.catalog.example.com/catalog/v8' }], paths };
};
