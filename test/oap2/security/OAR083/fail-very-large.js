const query = (version, name) => (version === '2.0'
  ? { name, in: 'query', type: 'string' }
  : { name, in: 'query', schema: { type: version.startsWith('3.0') ? 'string' : ['string', 'null'] } });

module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    const item = { get: { parameters: [query(version, 'page')], responses: { 200: { description: 'People' } } } };
    if (i % 11 === 5) item.get.parameters.push(query(version, 'email'));
    else if (i % 17 === 8) item.parameters = [query(version, 'password')];
    paths[`/directory/people/u${i}`] = item;
  }
  const info = { title: 'People Directory API', version: '2.9.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'api.directory.example.com', basePath: '/directory/v2', paths };
  return { openapi: version, info, servers: [{ url: 'https://api.directory.example.com/directory/v2' }], paths };
};
