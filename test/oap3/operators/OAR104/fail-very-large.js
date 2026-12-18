const M = 'post';

const schema = (version) => (version === '2.0' || version.startsWith('3.0') ? { type: 'object' } : { type: ['object', 'null'] });
const responses = (version) => (version === '2.0'
  ? { 200: { description: 'OK', schema: schema(version) } }
  : { 200: { description: 'OK', content: { 'application/json': { schema: schema(version) } } } });
const operation = (version, method, operationId, key) => {
  const parameters = [...key.matchAll(/\{([^{}]+)\}/g)].map(([, name]) => (version === '2.0'
    ? { name, in: 'path', required: true, type: 'string' }
    : { name, in: 'path', required: true, schema: { type: 'string' } }));
  return { operationId, tags: ['Regions'], ...(parameters.length > 0 ? { parameters } : {}), responses: responses(version) };
};

const keyFor = (i) => {
  if (i % 11 === 4) return `/regions/r${i}/sites/me`;
  if (i % 17 === 9) return `/regions/r${i}/sites/{siteId}`;
  if (i % 13 === 6) return `/regions/r${i}/sites/search`;
  return `/regions/r${i}/sites`;
};

module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    const key = keyFor(i);
    const item = { [M]: operation(version, M, `${M}Region${i}`, key) };
    if (i % 5 === 0 && M !== 'options') item.options = operation(version, 'options', `optionsRegion${i}`, key);
    paths[key] = item;
  }
  const info = { title: 'Regional Operations API', version: '5.2.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'api.operations.example.com', basePath: '/operations/v5', paths };
  return { openapi: version, info, servers: [{ url: 'https://api.operations.example.com/operations/v5' }], paths };
};
