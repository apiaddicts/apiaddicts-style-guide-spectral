const { linterForRule } = require('../../helpers/utils');

let linter;

const oar114fail = require('./OAR114/fail-example');
const oar114ok = require('./OAR114/ok-example');

const failParams = require('./OAR114/fail-params');
const okParams = require('./OAR114/ok-params');
const failVeryLarge = require('./OAR114/fail-very-large');
const okVeryLarge = require('./OAR114/ok-very-large');
const failExample31 = require('./OAR114/fail-example-31');
const okExample31 = require('./OAR114/ok-example-31');
const failExample320 = require('./OAR114/fail-example-320');
const okExample320 = require('./OAR114/ok-example-320');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR114');
  return linter;
});

test('apiq:OAR114 should find errors', () => {
  return linter.run(oar114fail).then((results) => {
    expect(results.length).toBe(4);
  });
});

test('apiq:OAR114 should find no errors', () => {
  return linter.run(oar114ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

const RULE = 'apiq:OAR114';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};

test.each([
  ['OpenAPI 3.1', failExample31, okExample31, [
    [['paths', '/payments', 'get', 'responses', '404'], 'Headers [x-api-key] are required'],
    [['paths', '/payments', 'post', 'responses', '201', 'headers', 'X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths', '/payments/{paymentId}', 'get', 'responses', '200'], 'Headers [x-api-key] are required'],
  ]],
  ['OpenAPI 3.2', failExample320, okExample320, [
    [['paths', '/search', 'query', 'responses', '200'], 'Headers [x-api-key] are required'],
    [['paths', '/search', 'additionalOperations', 'PURGE', 'responses', '202'], 'Headers [x-api-key] are required'],
    [['paths', '/search', 'additionalOperations', 'PURGE', 'responses', '202', 'headers', 'X-Powered-By'], 'Header X-Powered-By is not allowed'],
  ]],
])('apiq:OAR114 on %s reports exactly the non-compliant responses under paths', async (_label, fail, ok, expected) => {
  expect(await findings(fail)).toEqual(sorted(expected.map(([p, message]) => [p, `OAR114: ${message}`])));
  expect(await findings(ok)).toEqual([]);
});

test.each([
  ['the shipped options', {}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-api-key] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['no mandatory headers', {'mandatory-headers':''}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
  ]],
  ['any header allowed', {'allowed-headers':''}, [
    [['paths','/orders','get','responses','404'], 'Headers [x-api-key] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['padded mandatory headers in another case', {'mandatory-headers':' X-API-KEY , traceId '}, [
    [['paths','/orders','get','responses','206'], 'Headers [traceId] are required'],
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [X-API-KEY, traceId] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [X-API-KEY, traceId] are required'],
    [['paths','/orders','post','responses','201'], 'Headers [traceId] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [X-API-KEY, traceId] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [X-API-KEY] are required'],
    [['paths','/internal/status','get','responses','200'], 'Headers [traceId] are required'],
  ]],
  ['mandatory headers as a list', {'mandatory-headers':['traceId']}, [
    [['paths','/orders','get','responses','206'], 'Headers [traceId] are required'],
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [traceId] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [traceId] are required'],
    [['paths','/orders','post','responses','201'], 'Headers [traceId] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [traceId] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/internal/status','get','responses','200'], 'Headers [traceId] are required'],
  ]],
  ['allowed headers as a list', {'allowed-headers':['X-API-Key','x-powered-by']}, [
    [['paths','/orders','get','responses','200','headers','traceId'], 'Header traceId is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-api-key] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
    [['paths','/statuses','get','responses','200','headers','traceId'], 'Header traceId is not allowed'],
  ]],
  ['two included codes', {'included-response-codes':'200,default'}, [
    [['paths','/orders','get','responses','default'], 'Headers [x-api-key] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['an included range in lowercase', {'included-response-codes':'2xx'}, [
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
  ]],
  ['an included number', {'included-response-codes':404}, [
    [['paths','/orders','get','responses','404'], 'Headers [x-api-key] are required'],
  ]],
  ['a blank included list', {'included-response-codes':''}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-api-key] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['no excluded codes', {'excluded-response-codes':''}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-api-key] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','204'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['excluded codes in another case', {'excluded-response-codes':'404, DEFAULT'}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','post','responses','204'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['an excluded number', {'excluded-response-codes':204}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-api-key] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['no path exclusions', {'path-exclusions':''}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-api-key] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/status','get','responses','200'], 'Headers [x-api-key] are required'],
    [['paths','/status/details','get','responses','200'], 'Headers [x-api-key] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['two path exclusions', {'path-exclusions':'/status,/internal'}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-api-key] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['path exclusions as a list', {'path-exclusions':['/orders']}, [
    [['paths','/status','get','responses','200'], 'Headers [x-api-key] are required'],
    [['paths','/status/details','get','responses','200'], 'Headers [x-api-key] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['a path exclusion in another case', {'path-exclusions':'/STATUS'}, [
    [['paths','/orders','get','responses','206','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/orders','get','responses','404'], 'Headers [x-api-key] are required'],
    [['paths','/orders','get','responses','default'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX'], 'Headers [x-api-key] are required'],
    [['paths','/orders','post','responses','2XX','headers','X-Powered-By'], 'Header X-Powered-By is not allowed'],
    [['paths','/status','get','responses','200'], 'Headers [x-api-key] are required'],
    [['paths','/status/details','get','responses','200'], 'Headers [x-api-key] are required'],
    [['paths','/statuses','get','responses','200'], 'Headers [x-api-key] are required'],
  ]],
  ['every option at once', {'mandatory-headers':'traceId','allowed-headers':'traceId,X-Powered-By','included-response-codes':'200,206,2XX','excluded-response-codes':'','path-exclusions':'/statuses'}, [
    [['paths','/orders','get','responses','200','headers','X-API-Key'], 'Header X-API-Key is not allowed'],
    [['paths','/orders','get','responses','206'], 'Headers [traceId] are required'],
    [['paths','/orders','get','responses','206','headers','X-API-Key'], 'Header X-API-Key is not allowed'],
    [['paths','/orders','post','responses','2XX'], 'Headers [traceId] are required'],
    [['paths','/status','get','responses','200'], 'Headers [traceId] are required'],
    [['paths','/status/details','get','responses','200'], 'Headers [traceId] are required'],
    [['paths','/internal/status','get','responses','200'], 'Headers [traceId] are required'],
    [['paths','/internal/status','get','responses','200','headers','X-API-Key'], 'Header X-API-Key is not allowed'],
  ]],
])('apiq:OAR114 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(expected.map(([p, message]) => [p, `OAR114: ${message}`])));
});

test('apiq:OAR114 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test.each([["3.0.3",300],["3.0.3",3000],["3.1.0",300],["3.1.0",3000],["3.2.0",300],["3.2.0",3000]])('apiq:OAR114 on a generated %s document with %i paths', async (version, size) => {
  const indexes = Array.from({ length: size }, (_v, i) => i);
  const expected = [
    ...indexes.filter((i) => i % 11 === 5).map((i) => [['paths', `/ledger/entries/e${i}`, 'get', 'responses', '200'], 'OAR114: Headers [x-api-key] are required']),
    ...indexes.filter((i) => i % 11 !== 5 && i % 17 === 8).map((i) => [['paths', `/ledger/entries/e${i}`, 'get', 'responses', '200', 'headers', 'X-Powered-By'], 'OAR114: Header X-Powered-By is not allowed']),
  ];
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
