module.exports = (version, size) => {
  const paths = {};
  const responses = {};
  for (let i = 0; i < size; i += 1) {
    const name = i % 7 === 3 ? `Invoice${i}Result` : `Invoice${i}Response`;
    responses[name] = { description: `Invoice ${i}`, content: { 'application/json': { schema: { type: 'object' } } } };
    paths[`/invoices/i${i}`] = {
      get: { operationId: `getInvoice${i}`, responses: { 200: { $ref: `#/components/responses/${name}` }, default: { $ref: '#/components/responses/ErrorResponse' } } },
    };
  }
  responses.ErrorResponse = { description: 'Error' };
  return {
    openapi: version,
    info: { title: 'Billing Invoices API', version: '6.0.0' },
    servers: [{ url: 'https://api.billing.example.com/invoices/v6' }],
    paths,
    components: { responses },
  };
};
