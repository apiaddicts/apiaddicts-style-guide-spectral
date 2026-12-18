const M = 'delete';
const OK = '204';

const schema = (version) => (version === '2.0' || version.startsWith('3.0') ? { type: 'object' } : { type: ['object', 'null'] });
const response = (version, description) => (version === '2.0'
  ? { description, schema: schema(version) }
  : { description, content: { 'application/json': { schema: schema(version) } } });
const shared = (version, name) => ({ $ref: `#/${version === '2.0' ? 'responses' : 'components/responses'}/${name}` });

module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    let responses;
    if (i % 13 === 6) responses = {};
    else if (i % 7 === 3) responses = { 400: shared(version, 'BadRequest'), 500: response(version, 'Server error') };
    else if (i % 3 === 0) responses = { [OK]: shared(version, 'Ok'), 404: shared(version, 'NotFound') };
    else responses = { [OK]: response(version, 'Ok'), 409: response(version, 'Conflict') };
    paths[`/catalog/sections/s${i}/items`] = { [M]: { operationId: `${M}Section${i}Items`, tags: ['Catalog'], responses } };
  }
  paths['/status'] = { [M]: { operationId: `${M}Status`, responses: { 500: response(version, 'Excluded by default') } } };
  const responses = { BadRequest: response(version, 'Invalid request'), NotFound: response(version, 'Not found'), Ok: response(version, 'Ok') };
  const info = { title: 'Product Catalog API', version: '7.4.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'api.catalog.example.com', basePath: '/catalog/v7', paths, responses };
  return { openapi: version, info, servers: [{ url: 'https://api.catalog.example.com/catalog/v7' }], paths, components: { responses } };
};
