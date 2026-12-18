const body = { 'application/json': { schema: { type: ['object', 'null'] } } };

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Invoicing API', version: '2.0.0' },
  servers: [{ url: 'https://api.invoicing.example.com/v2' }],
  paths: {
    '/invoices': { get: { 'x-custom-example': 'operation level', responses: { 200: { description: 'Invoices', content: body } } } },
    '/invoices/{invoiceId}': { $ref: '#/components/pathItems/Invoice' },
    '/credit-notes': { 'x-custom-example': 'path level', get: { responses: { 200: { description: 'Credit notes' } } } },
    'x-legacy-routes': { get: { responses: { 200: { description: 'Extension keys are not paths' } } } },
  },
  webhooks: {
    invoicePaid: { get: { responses: { 200: { description: 'Webhooks are not checked' } } } },
  },
  components: {
    pathItems: {
      Invoice: { $ref: '#/components/pathItems/InvoiceBase' },
      InvoiceBase: { get: { responses: { 200: { 'x-custom-example': 'response level', description: 'Invoice', content: body } } } },
      Unused: { get: { responses: { 200: { description: 'Unreferenced path items are not checked' } } } },
    },
  },
};
