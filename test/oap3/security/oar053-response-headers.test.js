const { linterForRule } = require('../../helpers/utils');

const responseHeaders = require('../../../functions/apq-response-headers');

let linter;

const oar053fail = require('./OAR053/fail-example');
const oar053ok = require('./OAR053/ok-example');

const failParams = require('./OAR053/fail-params');
const okParams = require('./OAR053/ok-params');
const failVeryLarge = require('./OAR053/fail-very-large');
const okVeryLarge = require('./OAR053/ok-very-large');
const failExample31 = require('./OAR053/fail-example-31');
const okExample31 = require('./OAR053/ok-example-31');
const failExample320 = require('./OAR053/fail-example-320');
const okExample320 = require('./OAR053/ok-example-320');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR053');
  return linter;
});

test('apiq:OAR053 should find errors', () => {
  return linter.run(oar053fail).then((results) => {
    expect(results.length).toBe(6);
  });
});

test('apiq:OAR053 should find no errors', () => {
  return linter.run(oar053ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

const RULE = 'apiq:OAR053';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};

test.each([
  ['OpenAPI 3.1', failExample31, okExample31, [
    [['paths', '/payments', 'get', 'responses', '404'], 'Headers [x-trace-id] are required'],
    [['paths', '/payments', 'post', 'responses', '201', 'headers', 'X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths', '/payments/{paymentId}', 'get', 'responses', '200'], 'Headers [x-trace-id] are required'],
  ]],
  ['OpenAPI 3.2', failExample320, okExample320, [
    [['paths', '/search', 'query', 'responses', '200'], 'Headers [x-trace-id] are required'],
    [['paths', '/search', 'additionalOperations', 'PURGE', 'responses', '202'], 'Headers [x-trace-id] are required'],
    [['paths', '/search', 'additionalOperations', 'PURGE', 'responses', '202', 'headers', 'X-Powered-By'], 'Header X-Powered-By is not allowed'],
  ]],
])('apiq:OAR053 on %s reports exactly the non-compliant responses under paths', async (_label, fail, ok, expected) => {
  expect(await findings(fail)).toEqual(sorted(expected.map(([p, message]) => [p, `OAR053: ${message}`])));
  expect(await findings(ok)).toEqual([]);
});

test.each([
  ['the shipped options', {}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['no mandatory headers', {'mandatory-headers':''}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
  ]],
  ['any header allowed', {'allowed-headers':''}, [
    [['paths','/orders','get','responses','404'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['padded mandatory headers in another case', {'mandatory-headers':' X-TRACE-ID , x-request-id '}, [
    [['paths','/orders','get','responses','206'], 'Headers [x-request-id] are required'],
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [X-TRACE-ID, x-request-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [X-TRACE-ID, x-request-id] are required'],
    [['paths','/orders','post','responses','201'], 'Headers [x-request-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [X-TRACE-ID, x-request-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [X-TRACE-ID] are required'],
    [['paths','/internal/status','get','responses','200'], 'Headers [x-request-id] are required'],
  ]],
  ['mandatory headers as a list', {'mandatory-headers':['x-request-id']}, [
    [['paths','/orders','get','responses','206'], 'Headers [x-request-id] are required'],
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-request-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-request-id] are required'],
    [['paths','/orders','post','responses','201'], 'Headers [x-request-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-request-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/internal/status','get','responses','200'], 'Headers [x-request-id] are required'],
  ]],
  ['allowed headers as a list', {'allowed-headers':['X-Trace-ID','x-powered-by']}, [
    [['paths','/orders','get','responses','200','headers','x-request-id'], 'Header x-request-id is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
    [['paths','/statuses','get','responses','200','headers','x-request-id'], 'Header x-request-id is not allowed'],
  ]],
  ['two included codes', {'included-response-codes':'200,default'}, [
    [['paths','/orders','get','responses','default'], 'Headers [x-trace-id] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['an included range in lowercase', {'included-response-codes':'2xx'}, [
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
  ]],
  ['an included number', {'included-response-codes':404}, [
    [['paths','/orders','get','responses','404'], 'Headers [x-trace-id] are required'],
  ]],
  ['a blank included list', {'included-response-codes':''}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['no excluded codes', {'excluded-response-codes':''}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','204'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['excluded codes in another case', {'excluded-response-codes':'404, DEFAULT'}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','post','responses','204'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['an excluded number', {'excluded-response-codes':204}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['no path exclusions', {'path-exclusions':''}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/status','get','responses','200'], 'Headers [x-trace-id] are required'],
    [['paths','/status/details','get','responses','200'], 'Headers [x-trace-id] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['two path exclusions', {'path-exclusions':'/status,/internal'}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['path exclusions as a list', {'path-exclusions':['/orders']}, [
    [['paths','/status','get','responses','200'], 'Headers [x-trace-id] are required'],
    [['paths','/status/details','get','responses','200'], 'Headers [x-trace-id] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['a path exclusion in another case', {'path-exclusions':'/STATUS'}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-trace-id] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/status','get','responses','200'], 'Headers [x-trace-id] are required'],
    [['paths','/status/details','get','responses','200'], 'Headers [x-trace-id] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-trace-id] are required'],
  ]],
  ['every option at once', {'mandatory-headers':'x-request-id','allowed-headers':'x-request-id,X-Powered-By','included-response-codes':'200,206,2XX','excluded-response-codes':'','path-exclusions':'/statuses'}, [
    [['paths','/orders','get','responses','200','headers','X-Trace-ID'], 'Header X-Trace-ID is not allowed'],
    [['paths','/orders','get','responses','206'], 'Headers [x-request-id] are required'],
    [['paths','/orders','get','responses','206','headers','X-Trace-ID'], 'Header X-Trace-ID is not allowed'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-request-id] are required'],
    [['paths','/status','get','responses','200'], 'Headers [x-request-id] are required'],
    [['paths','/status/details','get','responses','200'], 'Headers [x-request-id] are required'],
    [['paths','/internal/status','get','responses','200'], 'Headers [x-request-id] are required'],
    [['paths','/internal/status','get','responses','200','headers','X-Trace-ID'], 'Header X-Trace-ID is not allowed'],
  ]],
])('apiq:OAR053 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(expected.map(([p, message]) => [p, `OAR053: ${message}`])));
});

test('apiq:OAR053 treats options of another type as blank', async () => {
  expect(await findings(failParams, { 'mandatory-headers': true, 'allowed-headers': null })).toEqual([]);
});

test('apq-response-headers ignores a response that is not an object, works without options and reads numeric codes in a list', () => {
  const context = { path: ['paths', '/orders', 'get', 'responses', '200'], rule: { name: 'apiq:OAR053' } };
  expect(responseHeaders(null, {}, context)).toEqual([]);
  expect(responseHeaders({ description: 'Ok', headers: { 'X-Debug': {} } }, undefined, context)).toEqual([]);
  expect(responseHeaders({ description: 'Ok' }, { 'mandatory-headers': 'x-trace-id', 'excluded-response-codes': [200, null] }, context)).toEqual([]);
  expect(responseHeaders({ description: 'Ok' }, { 'mandatory-headers': 'x-trace-id', 'excluded-response-codes': [404, false] }, context)).toEqual([
    { message: 'OAR053: Headers [x-trace-id] are required', path: ['paths', '/orders', 'get', 'responses', '200'] },
  ]);
});

test('apiq:OAR053 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test.each([["3.0.3",300],["3.0.3",3000],["3.1.0",300],["3.1.0",3000],["3.2.0",300],["3.2.0",3000]])('apiq:OAR053 on a generated %s document with %i paths', async (version, size) => {
  const indexes = Array.from({ length: size }, (_v, i) => i);
  const expected = [
    ...indexes.filter((i) => i % 11 === 5).map((i) => [['paths', `/ledger/entries/e${i}`, 'get', 'responses', '200'], 'OAR053: Headers [x-trace-id] are required']),
    ...indexes.filter((i) => i % 11 !== 5 && i % 17 === 8).map((i) => [['paths', `/ledger/entries/e${i}`, 'get', 'responses', '200', 'headers', 'X-Powered-By'], 'OAR053: Header X-Powered-By is not allowed']),
  ];
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
