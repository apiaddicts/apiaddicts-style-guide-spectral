module.exports = (version, size) => {
  const paths = {};
  const requestBodies = {};
  for (let i = 0; i < size; i += 1) {
    const name = i % 7 === 3 ? `Ticket${i}Request` : `Ticket${i}Body`;
    requestBodies[name] = { content: { 'application/json': { schema: { type: 'object', properties: { subject: { type: 'string' } } } } } };
    paths[`/tickets/t${i}`] = {
      post: { operationId: `createTicket${i}`, requestBody: { $ref: `#/components/requestBodies/${name}` }, responses: { 201: { description: 'Created' } } },
    };
  }
  return {
    openapi: version,
    info: { title: 'Support Desk API', version: '9.0.0' },
    servers: [{ url: 'https://api.support.example.com/desk/v9' }],
    paths,
    components: { requestBodies },
  };
};
