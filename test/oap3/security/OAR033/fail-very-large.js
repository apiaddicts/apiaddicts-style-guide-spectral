const header = (version, name) => (version === '2.0'
  ? { name, in: 'header', type: 'string' }
  : { name, in: 'header', schema: { type: version.startsWith('3.0') ? 'string' : ['string', 'null'] } });

module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    const item = { get: { parameters: [header(version, 'x-request-id')], responses: { 200: { description: 'Invoice' } } } };
    if (i % 11 === 5) item.get.parameters.push(header(version, 'Accept'));
    else if (i % 17 === 8) item.parameters = [header(version, 'authorization')];
    paths[`/billing/invoices/i${i}`] = item;
  }
  const info = { title: 'Billing API', version: '11.0.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'api.billing.example.com', basePath: '/billing/v11', paths };
  return { openapi: version, info, servers: [{ url: 'https://api.billing.example.com/billing/v11' }], paths };
};
