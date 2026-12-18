const nullable = (type) => ({ type: [type, 'null'] });
const resp = (code, description) => ({ [code]: { description, content: { 'application/json': { schema: nullable('object') } } } });
const op = (operationId, responses) => ({ operationId, responses });
const M = 'delete';

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Ledger Accounts API', version: '5.0.0' },
  servers: [{ url: 'https://api.ledger.example.com/v5' }],
  paths: {
    '/accounts': { [M]: op('deleteAccounts', { ...resp(204, 'Ok'), ...resp(400, 'Invalid request') }) },
    '/accounts/{accountId}': { $ref: '#/components/pathItems/Account' },
    '/ledgers': { [M]: op('deleteLedgers', resp(204, 'Ok')) },
    '/reports': { [M]: op('deleteReports', resp(204, 'Ok')) },
    '/ranges': { [M]: op('deleteRanges', { ...resp(204, 'Ok'), '2XX': { description: 'Any success' }, default: { description: 'Error' } }) },
    '/journal': { [M]: op('deleteJournal', { ...resp(204, 'Ok'), ...resp(500, 'Server error') }) },
    '/status': { [M]: op('deleteStatus', resp(500, 'Excluded by default')) },
    '/another': { [M]: op('deleteAnother', resp(503, 'Excluded by default')) },
    '/status/details': { [M]: op('deleteStatusDetails', { ...resp(204, 'Ok'), ...resp(500, 'Not excluded, the match is exact') }) },
  },
  webhooks: {
    accountClosed: { [M]: op('deleteAccountClosedWebhook', resp(500, 'Webhooks are not checked')) },
  },
  components: {
    pathItems: {
      Account: { [M]: op('deleteAccount', { ...resp(204, 'Ok'), ...resp(404, 'Not found') }) },
      Unused: { [M]: op('deleteUnused', resp(500, 'Unreferenced path items are not checked')) },
    },
  },
};
