const nullable = (type) => ({ type: [type, 'null'] });
const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: nullable('object') } } } });
const op = (operationId, responses) => ({ operationId, responses });
const M = 'put';

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Ledger Accounts API', version: '5.0.0' },
  servers: [{ url: 'https://api.ledger.example.com/v5' }],
  paths: {
    '/accounts': { [M]: op('putAccounts', { ...resp(400, 'Invalid request'), ...resp(500, 'Server error') }) },
    '/accounts/{accountId}': { $ref: '#/components/pathItems/Account' },
    '/ledgers': { [M]: op('putLedgers', {}) },
    '/reports': { [M]: { operationId: 'putReports', summary: 'Responses omitted, allowed since OpenAPI 3.1' } },
    '/ranges': { [M]: op('putRanges', { '2XX': { description: 'Any success' }, default: { description: 'Error' } }) },
    '/journal': { [M]: op('putJournal', { ...resp(200, 'Ok'), ...resp(500, 'Server error') }) },
    '/status': { [M]: op('putStatus', resp(500, 'Excluded by default')) },
    '/another': { [M]: op('putAnother', resp(503, 'Excluded by default')) },
    '/status/details': { [M]: op('putStatusDetails', resp(500, 'Not excluded, the match is exact')) },
  },
  webhooks: {
    accountClosed: { [M]: op('putAccountClosedWebhook', resp(500, 'Webhooks are not checked')) },
  },
  components: {
    pathItems: {
      Account: { [M]: op('putAccount', resp(404, 'Not found')) },
      Unused: { [M]: op('putUnused', resp(500, 'Unreferenced path items are not checked')) },
    },
  },
};
