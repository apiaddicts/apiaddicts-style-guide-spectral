module.exports = (version, size) => {
  const paths = {};
  const requestBodies = {};
  for (let i = 0; i < size; i += 1) {
    requestBodies[`Ticket${i}Body`] = { content: { 'application/json': { schema: { type: 'object', properties: { subject: { type: 'string' } } } } } };
    paths[`/tickets/t${i}`] = {
      post: { operationId: `createTicket${i}`, requestBody: { $ref: `#/components/requestBodies/Ticket${i}Body` }, responses: { 201: { description: 'Created' } } },
      put: {
        operationId: `replaceTicket${i}`,
        requestBody: { content: { 'application/json': { schema: { $ref: `#/components/schemas/Ticket${i % 10}` } } } },
        responses: { 200: { description: 'Ok' } },
      },
    };
  }
  const schemas = Object.fromEntries(Array.from({ length: 10 }, (_v, i) => [`Ticket${i}`, { type: 'object' }]));
  return {
    openapi: version,
    info: { title: 'Support Desk API', version: '9.0.0' },
    servers: [{ url: 'https://api.support.example.com/desk/v9' }],
    paths,
    components: { schemas, requestBodies },
  };
};
