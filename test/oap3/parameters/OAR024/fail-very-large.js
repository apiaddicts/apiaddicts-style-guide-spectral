const query = (version, name) => (version === '2.0'
  ? { name, in: 'query', type: 'integer' }
  : { name, in: 'query', schema: { type: version.startsWith('3.0') ? 'integer' : ['integer', 'null'] } });
const header = (version, name) => ({ ...query(version, name), in: 'header' });

module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    let parameters = [query(version, '$start'), query(version, '$total')];
    if (i % 11 === 5) parameters = undefined;
    else if (i % 17 === 8) parameters = [header(version, '$start'), header(version, '$total')];
    paths[`/warehouse/stock/s${i}`] = { get: { ...(parameters ? { parameters } : {}), responses: { 200: { description: 'Stock page' } } } };
    paths[`/warehouse/stock/s${i}/{itemId}`] = { get: { responses: { 200: { description: 'Detail paths are never checked' } } } };
  }
  const info = { title: 'Warehouse API', version: '7.2.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'api.warehouse.example.com', basePath: '/warehouse/v7', paths };
  return { openapi: version, info, servers: [{ url: 'https://api.warehouse.example.com/warehouse/v7' }], paths };
};
