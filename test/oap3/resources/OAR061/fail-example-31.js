const nullable = (type) => ({ type: [type, 'null'] });
const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: nullable('object') } } } });
const op = (operationId, responses) => ({ operationId, responses });
const M = 'get';

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Ledger Accounts API', version: '5.0.0' },
  servers: [{ url: 'https://api.ledger.example.com/v5' }],
  paths: {
    '/accounts': { [M]: op('getAccounts', { ...resp(400, 'Invalid request'), ...resp(500, 'Server error') }) },
    '/accounts/{accountId}': { $ref: '#/components/pathItems/Account' },
    '/ledgers': { [M]: op('getLedgers', {}) },
    '/reports': { [M]: { operationId: 'getReports', summary: 'Responses omitted, allowed since OpenAPI 3.1' } },
    '/ranges': { [M]: op('getRanges', { '2XX': { description: 'Any success' }, default: { description: 'Error' } }) },
    '/journal': { [M]: op('getJournal', { ...resp(200, 'Ok'), ...resp(500, 'Server error') }) },
    '/status': { [M]: op('getStatus', resp(500, 'Excluded by default')) },
    '/another': { [M]: op('getAnother', resp(503, 'Excluded by default')) },
    '/status/details': { [M]: op('getStatusDetails', resp(500, 'Not excluded, the match is exact')) },
  },
  webhooks: {
    accountClosed: { [M]: op('getAccountClosedWebhook', resp(500, 'Webhooks are not checked')) },
  },
  components: {
    pathItems: {
      Account: { [M]: op('getAccount', resp(404, 'Not found')) },
      Unused: { [M]: op('getUnused', resp(500, 'Unreferenced path items are not checked')) },
    },
  },
};
