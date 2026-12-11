module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    const item = { get: { operationId: `getQuote${i}`, responses: { 200: { description: 'Quote' } } } };
    if (version !== '2.0') item.servers = [{ url: `https://quotes.example.com/legacy/quotes/q${i}/v1` }];
    paths[`/quotes/q${i}`] = item;
  }
  const info = { title: 'Quote Engine API', version: '7.1.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'quotes.example.com', basePath: '/insurance/api-quotes/v7', paths };
  const servers = Array.from({ length: size / 50 }, (_v, i) => ({
    url: i % 7 === 3 ? `https://region${i}.quotes.example.com/insurance/api-quotes/v7` : `https://region${i}.quotes.example.com/api-quotes/v7`,
  }));
  return { openapi: version, info, servers, paths };
};
