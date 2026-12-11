const query = (name) => ({ name, in: 'query', schema: { type: ['string', 'null'] } });
const ok = { 200: { description: 'Ok', content: { 'application/json': { schema: { type: ['object', 'null'] } } } } };

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Customer Portal API', version: '4.2.0' },
  servers: [{ url: 'https://api.portal.example.com/portal/v4' }],
  paths: {
    '/customers': { get: { parameters: [{ $ref: '#/components/parameters/PageQuery' }], responses: ok } },
    '/logins': { $ref: '#/components/pathItems/Logins' },
  },
  webhooks: {
    customerCreated: { post: { parameters: [query('email')], responses: ok } },
  },
  components: {
    parameters: {
      PageQuery: { $ref: '#/components/parameters/PageQueryBase' },
      PageQueryBase: query('page'),
    },
    pathItems: {
      Logins: { parameters: [query('locale')], post: { responses: ok } },
      Unused: { get: { parameters: [query('password')], responses: ok } },
    },
  },
};
