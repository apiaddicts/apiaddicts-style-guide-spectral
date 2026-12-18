const sections = ['books', 'music', 'films', 'games', 'toys', 'garden', 'kitchen', 'sports'];

module.exports = (version, size) => {
  const v2 = version === '2.0';
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    const section = sections[i % sections.length];
    const content = v2 ? { schema: { type: 'object' } } : { content: { 'application/json': { schema: version.startsWith('3.0') ? { type: 'object', nullable: true } : { type: ['object', 'null'] } } } };
    paths[`/${section}/s${i}/status`] = { get: { operationId: `get${section}${i}Status`, responses: { 200: { description: 'Ok', ...content } } } };
  }
  const info = { title: 'Retail Catalog API', version: '3.1.0' };
  if (v2) return { swagger: '2.0', info, host: 'api.retail.example.com', basePath: '/status', paths };
  return { openapi: version, info, servers: [{ url: 'https://api.retail.example.com/status' }], paths };
};
