module.exports = (version, size) => {
  const paths = {};
  for (let i = 0; i < size; i += 1) {
    const item = { get: { operationId: `getRoute${i}`, responses: { 200: { description: 'Route' } } } };
    if (version !== '2.0') item.servers = [{ url: `https://route${i}.legacy.example.com/v1` }];
    paths[`/routes/r${i}`] = item;
  }
  const info = { title: 'Route Planning API', version: '5.2.0' };
  if (version === '2.0') return { swagger: '2.0', info, host: 'routes.example.com:8443', basePath: '/api-routes/v5', paths };
  const servers = Array.from({ length: size / 50 }, (_v, i) => ({
    url: i % 7 === 3 ? `https://region${i}.routes.example.com/api-routes/v5` : `https://region${i}.routes.apiquality.io/api-routes/v5`,
  }));
  return { openapi: version, info, servers, paths };
};
