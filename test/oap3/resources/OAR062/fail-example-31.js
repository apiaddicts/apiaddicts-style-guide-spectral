const nullable = (type) => ({ type: [type, 'null'] });
const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: nullable('object') } } } });
const op = (operationId, responses) => ({ operationId, responses });
const M = 'post';

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Ledger Accounts API', version: '5.0.0' },
  servers: [{ url: 'https://api.ledger.example.com/v5' }],
  paths: {
    '/accounts': { [M]: op('postAccounts', { ...resp(400, 'Invalid request'), ...resp(500, 'Server error') }) },
    '/accounts/{accountId}': { $ref: '#/components/pathItems/Account' },
    '/ledgers': { [M]: op('postLedgers', {}) },
    '/reports': { [M]: { operationId: 'postReports', summary: 'Responses omitted, allowed since OpenAPI 3.1' } },
    '/ranges': { [M]: op('postRanges', { '2XX': { description: 'Any success' }, default: { description: 'Error' } }) },
    '/journal': { [M]: op('postJournal', { ...resp(201, 'Ok'), ...resp(500, 'Server error') }) },
    '/status': { [M]: op('postStatus', resp(500, 'Excluded by default')) },
    '/another': { [M]: op('postAnother', resp(503, 'Excluded by default')) },
    '/status/details': { [M]: op('postStatusDetails', resp(500, 'Not excluded, the match is exact')) },
  },
  webhooks: {
    accountClosed: { [M]: op('postAccountClosedWebhook', resp(500, 'Webhooks are not checked')) },
  },
  components: {
    pathItems: {
      Account: { [M]: op('postAccount', resp(404, 'Not found')) },
      Unused: { [M]: op('postUnused', resp(500, 'Unreferenced path items are not checked')) },
    },
  },
};
