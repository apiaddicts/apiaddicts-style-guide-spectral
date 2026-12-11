const query = (name) => ({ name, in: 'query', schema: { type: ['string', 'null'] } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: ['object', 'null'] } } } } };

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Fleet Tracking API', version: '3.1.0' },
  servers: [{ url: 'https://api.fleet.example.com/fleet/v3' }],
  paths: {
    '/vehicles': { get: { parameters: [{ $ref: '#/components/parameters/Param1' }, query('param2'), query('param3')], responses: ok } },
    '/drivers': { $ref: '#/components/pathItems/Drivers' },
    '/routes': { $ref: '#/components/pathItems/Routes' },
  },
  webhooks: {
    vehicleMoved: { get: { responses: ok } },
  },
  components: {
    parameters: {
      Param1: { $ref: '#/components/parameters/Param1Base' },
      Param1Base: query('param1'),
    },
    pathItems: {
      Drivers: { get: { parameters: [query('param1'), query('param2'), query('param3')], responses: ok } },
      Routes: { parameters: [query('param3')], get: { parameters: [{ $ref: '#/components/parameters/Param1' }, query('param2')], responses: ok } },
      Unused: { get: { responses: ok } },
    },
  },
};
