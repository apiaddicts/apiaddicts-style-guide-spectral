module.exports = (version, size) => {
  const paths = {};
  const responses = {};
  for (let i = 0; i < size; i += 1) {
    responses[`Invoice${i}Response`] = { description: `Invoice ${i}`, content: { 'application/json': { schema: { $ref: `#/components/schemas/Invoice${i % 10}` } } } };
    paths[`/invoices/i${i}`] = {
      get: { operationId: `getInvoice${i}`, responses: { 200: { $ref: `#/components/responses/Invoice${i}Response` }, default: { $ref: '#/components/responses/ErrorResponse' } } },
      delete: { operationId: `deleteInvoice${i}`, responses: { 204: { description: 'Deleted' } } },
    };
  }
  responses.ErrorResponse = { description: 'Error' };
  const schemas = Object.fromEntries(Array.from({ length: 10 }, (_v, i) => [`Invoice${i}`, { type: 'object' }]));
  return {
    openapi: version,
    info: { title: 'Billing Invoices API', version: '6.0.0' },
    servers: [{ url: 'https://api.billing.example.com/invoices/v6' }],
    paths,
    components: { schemas, responses },
  };
};
