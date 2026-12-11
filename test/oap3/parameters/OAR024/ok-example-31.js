const query = (name) => ({ name, in: 'query', schema: { type: ['integer', 'null'] } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: ['object', 'null'] } } } } };

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Fleet Tracking API', version: '3.1.0' },
  servers: [{ url: 'https://api.fleet.example.com/fleet/v3' }],
  paths: {
    '/vehicles': { get: { parameters: [{ $ref: '#/components/parameters/TotalParam' }, { $ref: '#/components/parameters/StartParam' }], responses: ok } },
    '/drivers': { $ref: '#/components/pathItems/Drivers' },
    '/routes': { $ref: '#/components/pathItems/Routes' },
    '/health': { get: { responses: ok } },
  },
  webhooks: {
    vehicleMoved: { get: { responses: ok } },
  },
  components: {
    parameters: {
      StartParam: { $ref: '#/components/parameters/StartParamBase' },
      StartParamBase: query('$start'),
      TotalParam: query('$total'),
    },
    pathItems: {
      Drivers: { parameters: [query('$start'), query('$total')], get: { responses: ok } },
      Routes: { get: { parameters: [{ $ref: '#/components/parameters/StartParam' }, { $ref: '#/components/parameters/TotalParam' }], responses: ok } },
      Unused: { get: { responses: ok } },
    },
  },
};
