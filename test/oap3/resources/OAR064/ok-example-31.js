const nullable = (type) => ({ type: [type, 'null'] });
const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: nullable('object') } } } });
const op = (operationId, responses) => ({ operationId, responses });
const M = 'patch';

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Ledger Accounts API', version: '5.0.0' },
  servers: [{ url: 'https://api.ledger.example.com/v5' }],
  paths: {
    '/accounts': { [M]: op('patchAccounts', { ...resp(200, 'Ok'), ...resp(400, 'Invalid request') }) },
    '/accounts/{accountId}': { $ref: '#/components/pathItems/Account' },
    '/ledgers': { [M]: op('patchLedgers', resp(200, 'Ok')) },
    '/reports': { [M]: op('patchReports', resp(200, 'Ok')) },
    '/ranges': { [M]: op('patchRanges', { ...resp(200, 'Ok'), '2XX': { description: 'Any success' }, default: { description: 'Error' } }) },
    '/journal': { [M]: op('patchJournal', { ...resp(200, 'Ok'), ...resp(500, 'Server error') }) },
    '/status': { [M]: op('patchStatus', resp(500, 'Excluded by default')) },
    '/another': { [M]: op('patchAnother', resp(503, 'Excluded by default')) },
    '/status/details': { [M]: op('patchStatusDetails', { ...resp(200, 'Ok'), ...resp(500, 'Not excluded, the match is exact') }) },
  },
  webhooks: {
    accountClosed: { [M]: op('patchAccountClosedWebhook', resp(500, 'Webhooks are not checked')) },
  },
  components: {
    pathItems: {
      Account: { [M]: op('patchAccount', { ...resp(200, 'Ok'), ...resp(404, 'Not found') }) },
      Unused: { [M]: op('patchUnused', resp(500, 'Unreferenced path items are not checked')) },
    },
  },
};
