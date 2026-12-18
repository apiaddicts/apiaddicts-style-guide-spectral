module.exports = (size) => {
  const paths = {};
  const definitions = {};
  for (let i = 0; i < size; i += 1) {
    definitions[`Invoice${i}Response`] = { type: 'object', properties: { total: { type: 'number' } } };
    paths[`/invoices/i${i}`] = {
      get: {
        operationId: `getInvoice${i}`,
        responses: { 200: { description: `Invoice ${i}`, schema: { $ref: `#/definitions/Invoice${i}Response` } }, default: { $ref: '#/responses/ErrorResponse' } },
      },
      delete: { operationId: `deleteInvoice${i}`, responses: { 204: { description: 'Deleted' } } },
    };
  }
  return {
    swagger: '2.0',
    info: { title: 'Billing Invoices API', version: '6.0.0' },
    host: 'api.billing.example.com',
    basePath: '/invoices/v6',
    paths,
    definitions,
    responses: { ErrorResponse: { description: 'Error' } },
  };
};
