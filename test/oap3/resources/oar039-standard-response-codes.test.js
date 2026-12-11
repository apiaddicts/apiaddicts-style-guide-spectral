const { linterForRule } = require('../../helpers/utils');

const standardResponseCodes = require('../../../functions/apq-standard-response-codes');

let linter;

const oar039fail = require('./OAR039/fail-example');
const oar039ok = require('./OAR039/ok-example');

const failParams = require('./OAR039/fail-params');
const okParams = require('./OAR039/ok-params');
const failVeryLarge = require('./OAR039/fail-very-large');
const okVeryLarge = require('./OAR039/ok-very-large');
const failExample31 = require('./OAR039/fail-example-31');
const okExample31 = require('./OAR039/ok-example-31');
const failExample320 = require('./OAR039/fail-example-320');
const okExample320 = require('./OAR039/ok-example-320');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR039');
  return linter;
});

test('apiq:OAR039 should find errors', () => {
  return linter.run(oar039fail).then((results) => {
    expect(results.length).toBe(18);
  });
});

test('apiq:OAR039 should find no errors', () => {
  return linter.run(oar039ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

const RULE = 'apiq:OAR039';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const missing = (path, method, codes) => [['paths', path, ...[method].flat()], `OAR039: Response code ${codes} must be defined.`];

test.each([
  ['the shipped options', {}, [
    missing('/patients', 'post', '503'),
    missing('/patients/{patientId}', 'get', '404'),
    missing('/patients/{patientId}', 'get', '503'),
    missing('/patients/{patientId}', 'delete', '200'),
    missing('/patients/{patientId}', 'patch', '404'),
    missing('/patients/{patientId}', 'patch', '415'),
    missing('/patients/{patientId}', 'patch', '500'),
    missing('/patients/{patientId}', 'patch', '503'),
    missing('/patients/{patientId}/visits', 'post', '404'),
    missing('/patients/get', 'post', '404'),
    missing('/patients/get', 'post', '415'),
    missing('/patients/get', 'post', '500'),
    missing('/patients/get', 'post', '503'),
    missing('/health', 'get', '400'),
    missing('/health', 'get', '500'),
    missing('/health', 'get', '503'),
  ], [

  ]],
  ['a blank required codes value', {'required-codes-by-resources-paths':''}, [
    missing('/patients', 'post', '503'),
    missing('/patients/{patientId}', 'get', '404'),
    missing('/patients/{patientId}', 'get', '503'),
    missing('/patients/{patientId}', 'delete', '200'),
    missing('/patients/{patientId}', 'patch', '404'),
    missing('/patients/{patientId}', 'patch', '415'),
    missing('/patients/{patientId}', 'patch', '500'),
    missing('/patients/{patientId}', 'patch', '503'),
    missing('/patients/{patientId}/visits', 'post', '404'),
    missing('/patients/get', 'post', '404'),
    missing('/patients/get', 'post', '415'),
    missing('/patients/get', 'post', '500'),
    missing('/patients/get', 'post', '503'),
    missing('/health', 'get', '400'),
    missing('/health', 'get', '500'),
    missing('/health', 'get', '503'),
  ], [

  ]],
  ['required codes as a list of groups', {'required-codes-by-resources-paths':['get:^/patients$:200,404','post:^/patients$:201']}, [
    missing('/patients', 'get', '404'),
  ], [
    missing('/patients', 'get', '404'),
  ]],
  ['several methods and regexes per group', {'required-codes-by-resources-paths':'get,delete:^/patients/\\{[^/{}]+\\}$,^/health$:200,404;post:^/patients$:201|202'}, [
    missing('/patients/{patientId}', 'get', '404'),
    missing('/patients/{patientId}', 'delete', '200'),
    missing('/health', 'get', '404'),
  ], [
    missing('/health', 'get', '404'),
  ]],
  ['padded alternatives', {'required-codes-by-resources-paths':'get:^/patients$: 200 | 206 , 404'}, [
    missing('/patients', 'get', '404'),
  ], [
    missing('/patients', 'get', '404'),
  ]],
  ['a regex that must match the whole path', {'required-codes-by-resources-paths':'get:/patients:418'}, [
    missing('/patients', 'get', '418'),
  ], [
    missing('/patients', 'get', '418'),
  ]],
  ['a code range in another case', {'required-codes-by-resources-paths':'get:^/patients$:2xx,4XX'}, [
    missing('/patients', 'get', '4XX'),
  ], [
    missing('/patients', 'get', '4XX'),
  ]],
  ['the first matching group wins', {'required-codes-by-resources-paths':'get:^/patients.*$:418;get:^/patients$:200'}, [
    missing('/patients', 'get', '418'),
    missing('/patients/{patientId}', 'get', '418'),
    missing('/patients/{patientId}/visits', 'get', '418'),
  ], [
    missing('/patients', 'get', '418'),
    missing('/patients/{patientId}', 'get', '418'),
    missing('/patients/{patientId}/visits', 'get', '418'),
  ]],
  ['malformed groups are ignored', {'required-codes-by-resources-paths':'get:^/patients$;get:^/health($:200;post:^/patients$:201,409'}, [
    missing('/patients', 'post', '409'),
  ], [
    missing('/patients', 'post', '409'),
  ]],
  ['repeated codes', {'required-codes-by-resources-paths':'get:^/health$:500,500,404'}, [
    missing('/health', 'get', '500'),
    missing('/health', 'get', '404'),
  ], [
    missing('/health', 'get', '404'),
  ]],
  ['a method outside the base ones', {'required-codes-by-resources-paths':'head:.*:200,404'}, [
    missing('/patients/{patientId}/visits/{visitId}', 'head', '404'),
  ], [
    missing('/patients/{patientId}/visits/{visitId}', 'head', '404'),
  ]],
  ['no exclusions', {'resources-exclusions':''}, [
    missing('/patients', 'post', '503'),
    missing('/patients/{patientId}', 'get', '404'),
    missing('/patients/{patientId}', 'get', '503'),
    missing('/patients/{patientId}', 'delete', '200'),
    missing('/patients/{patientId}', 'patch', '404'),
    missing('/patients/{patientId}', 'patch', '415'),
    missing('/patients/{patientId}', 'patch', '500'),
    missing('/patients/{patientId}', 'patch', '503'),
    missing('/patients/{patientId}/visits', 'post', '404'),
    missing('/patients/get', 'post', '404'),
    missing('/patients/get', 'post', '415'),
    missing('/patients/get', 'post', '500'),
    missing('/patients/get', 'post', '503'),
    missing('/status', 'get', '400'),
    missing('/status', 'get', '500'),
    missing('/status', 'get', '503'),
    missing('/health', 'get', '400'),
    missing('/health', 'get', '500'),
    missing('/health', 'get', '503'),
  ], [
    missing('/status', 'get', '400'),
    missing('/status', 'get', '500'),
    missing('/status', 'get', '503'),
  ]],
  ['exclusions in the Sonar format', {'resources-exclusions':'get,post:/patients,/health;patch:/patients/{patientId}'}, [
    missing('/patients/{patientId}', 'get', '404'),
    missing('/patients/{patientId}', 'get', '503'),
    missing('/patients/{patientId}', 'delete', '200'),
    missing('/patients/{patientId}/visits', 'post', '404'),
    missing('/patients/get', 'post', '404'),
    missing('/patients/get', 'post', '415'),
    missing('/patients/get', 'post', '500'),
    missing('/patients/get', 'post', '503'),
    missing('/status', 'get', '400'),
    missing('/status', 'get', '500'),
    missing('/status', 'get', '503'),
  ], [
    missing('/status', 'get', '400'),
    missing('/status', 'get', '500'),
    missing('/status', 'get', '503'),
  ]],
  ['exclusions as a list', {'resources-exclusions':['get:/status','post:/patients']}, [
    missing('/patients/{patientId}', 'get', '404'),
    missing('/patients/{patientId}', 'get', '503'),
    missing('/patients/{patientId}', 'delete', '200'),
    missing('/patients/{patientId}', 'patch', '404'),
    missing('/patients/{patientId}', 'patch', '415'),
    missing('/patients/{patientId}', 'patch', '500'),
    missing('/patients/{patientId}', 'patch', '503'),
    missing('/patients/{patientId}/visits', 'post', '404'),
    missing('/patients/get', 'post', '404'),
    missing('/patients/get', 'post', '415'),
    missing('/patients/get', 'post', '500'),
    missing('/patients/get', 'post', '503'),
    missing('/health', 'get', '400'),
    missing('/health', 'get', '500'),
    missing('/health', 'get', '503'),
  ], [

  ]],
  ['an exclusion written as a regex', {'resources-exclusions':'get:/patients/.*'}, [
    missing('/patients', 'post', '503'),
    missing('/patients/{patientId}', 'delete', '200'),
    missing('/patients/{patientId}', 'patch', '404'),
    missing('/patients/{patientId}', 'patch', '415'),
    missing('/patients/{patientId}', 'patch', '500'),
    missing('/patients/{patientId}', 'patch', '503'),
    missing('/patients/{patientId}/visits', 'post', '404'),
    missing('/patients/get', 'post', '404'),
    missing('/patients/get', 'post', '415'),
    missing('/patients/get', 'post', '500'),
    missing('/patients/get', 'post', '503'),
    missing('/status', 'get', '400'),
    missing('/status', 'get', '500'),
    missing('/status', 'get', '503'),
    missing('/health', 'get', '400'),
    missing('/health', 'get', '500'),
    missing('/health', 'get', '503'),
  ], [
    missing('/status', 'get', '400'),
    missing('/status', 'get', '500'),
    missing('/status', 'get', '503'),
  ]],
  ['an exclusion method in another case', {'resources-exclusions':'GET:/health,/status'}, [
    missing('/patients', 'post', '503'),
    missing('/patients/{patientId}', 'get', '404'),
    missing('/patients/{patientId}', 'get', '503'),
    missing('/patients/{patientId}', 'delete', '200'),
    missing('/patients/{patientId}', 'patch', '404'),
    missing('/patients/{patientId}', 'patch', '415'),
    missing('/patients/{patientId}', 'patch', '500'),
    missing('/patients/{patientId}', 'patch', '503'),
    missing('/patients/{patientId}/visits', 'post', '404'),
    missing('/patients/get', 'post', '404'),
    missing('/patients/get', 'post', '415'),
    missing('/patients/get', 'post', '500'),
    missing('/patients/get', 'post', '503'),
  ], [

  ]],
])('apiq:OAR039 options: %s', async (_label, functionOptions, fail, ok) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(fail));
  expect(await findings(okParams, functionOptions)).toEqual(sorted(ok));
});

test('apiq:OAR039 on OpenAPI 3.1 follows chained path item refs and skips webhooks, x- paths and unused path items', async () => {
  expect(await findings(failExample31)).toEqual(sorted(['400', '404', '500', '503'].map((code) => missing('/sessions/{sessionId}', 'get', code))));
  expect(await findings(okExample31)).toEqual([]);
});

test('apiq:OAR039 on OpenAPI 3.2 checks query and additionalOperations only when a group lists their method', async () => {
  expect(await findings(failExample320)).toEqual([]);
  const options = { 'required-codes-by-resources-paths': 'query:^/search$:200,400;purge:^/search$:202,404' };
  expect(await findings(failExample320, options)).toEqual(sorted([missing('/search', 'query', '400'), missing('/search', ['additionalOperations', 'PURGE'], '404')]));
  expect(await findings(okExample320, options)).toEqual([]);
});

test('apiq:OAR039 treats options of another type as blank and ignores groups without codes and invalid exclusions', async () => {
  const withoutExclusions = await findings(failParams, { 'resources-exclusions': '' });
  expect(await findings(failParams, { 'required-codes-by-resources-paths': 7, 'resources-exclusions': null })).toEqual(withoutExclusions);
  expect(await findings(failParams, { 'resources-exclusions': 'get:/patients(' })).toEqual(withoutExclusions);
  expect(await findings(failParams, { 'required-codes-by-resources-paths': 'get:^/patients$: ;get:^/health$:404' })).toEqual([missing('/health', 'get', '404')]);
});

test('apq-standard-response-codes ignores operations without responses and works without options', () => {
  const context = { path: ['paths', '/patients', 'get'], rule: { name: 'apiq:OAR039' } };
  expect(standardResponseCodes(null, {}, context)).toEqual([]);
  expect(standardResponseCodes({ responses: { 200: { description: 'Ok' }, 400: {}, 500: {} } }, undefined, context)).toEqual([
    { message: 'OAR039: Response code 503 must be defined.', path: ['paths', '/patients', 'get'] },
  ]);
});

test.each([["3.0.3",300],["3.0.3",3000],["3.1.0",300],["3.1.0",3000],["3.2.0",300],["3.2.0",3000]])('apiq:OAR039 on a generated %s document with %i paths', async (version, size) => {
  const expected = Array.from({ length: size }, (_v, i) => i).filter((i) => i % 9 === 4).map((i) => missing(`/stores/{storeId}/shelf${i}`, 'get', '503'));
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
