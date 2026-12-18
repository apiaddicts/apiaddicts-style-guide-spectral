const M = 'X-Trace-ID';
const F = 'X-Powered-By';

const header = (version) => (version === '2.0' ? { type: 'string' } : { schema: { type: version.startsWith('3.0') ? 'string' : ['string', 'null'] } });

module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    let headers = { [M]: header(version) };
    if (i % 11 === 5) headers = undefined;
    else if (i % 17 === 8) headers = { [M]: header(version), [F]: header(version) };
    paths[`/ledger/entries/e${i}`] = { get: { responses: { 200: { description: 'Entry', ...(headers ? { headers } : {}) }, 204: { description: 'Excluded by default' } } } };
  }
  const info = { title: 'Ledger API', version: '9.0.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'api.ledger.example.com', basePath: '/ledger/v9', paths };
  return { openapi: version, info, servers: [{ url: 'https://api.ledger.example.com/ledger/v9' }], paths };
};
