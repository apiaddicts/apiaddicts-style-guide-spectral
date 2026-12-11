const { linterForRule } = require('../../helpers/utils');

let linter;

const oar062fail = require('./OAR062/fail-example');
const oar062ok = require('./OAR062/ok-example');
const oar062failNoMandatoryCode = require('./OAR062/fail-no-mandatory-code');
const oar062okSingleMandatoryCode = require('./OAR062/ok-single-mandatory-code');
const oar062okTwoMandatoryCodesPresent = require('./OAR062/ok-two-mandatory-codes-present');
const oar062okAllMandatoryCodesPresent = require('./OAR062/ok-all-mandatory-codes-present');
const oar062failLargeMultiOperation = require('./OAR062/fail-large-multi-operation');

const failPathFilter = require('./OAR062/fail-path-filter');
const okPathFilter = require('./OAR062/ok-path-filter');
const failVeryLarge = require('./OAR062/fail-very-large');
const okVeryLarge = require('./OAR062/ok-very-large');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR062');
  return linter;
});

test('apiq:OAR062 should find errors', () => {
  return linter.run(oar062fail).then((results) => {
    expect(results.length).toBeGreaterThanOrEqual(1);
  });
});

test('apiq:OAR062 should find no errors', () => {
  return linter.run(oar062ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR062 should flag an operation with only non-mandatory response codes', () => {
  return linter.run(oar062failNoMandatoryCode).then((results) => {
    expect(results.length).toBe(1);
  });
});

test('apiq:OAR062 should pass with exactly one mandatory response code present', () => {
  return linter.run(oar062okSingleMandatoryCode).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR062 should pass with two mandatory response codes present simultaneously (oneOf regression)', () => {
  return linter.run(oar062okTwoMandatoryCodesPresent).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR062 should pass with every mandatory response code present at once', () => {
  return linter.run(oar062okAllMandatoryCodesPresent).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR062 should flag only the non-compliant operations and exclude /status', () => {
  return linter.run(oar062failLargeMultiOperation).then((results) => {
    expect(results.length).toBe(3);
    expect(results.some((result) => result.path.includes('/status'))).toBe(false);
  });
});

const RULE = 'apiq:OAR062';
const M = 'post';
const DEFAULT_CODES = '200, 201, 202, 204, 206';
const EVERY = ["/orders","/orders/{orderId}","/orders/{orderId}/lines","/internal/health","/v2/health","/health","/status","/another","/admin/audit"];
const ALL = ["/orders","/orders/{orderId}","/orders/{orderId}/lines","/internal/health","/v2/health","/health","/admin/audit"];
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const at = (p, codes = DEFAULT_CODES) => [p.map(String), `OAR062: At least one of these response codes must be defined: ${codes}.`];
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};

test.each([
  ['the rule default', undefined, ALL, DEFAULT_CODES],
  ['a single code', { 'mandatory-response-codes': '404' }, ALL.filter((p) => p !== '/orders/{orderId}'), '404'],
  ['a padded list', { 'mandatory-response-codes': ' 404 , 503 ' }, ALL.filter((p) => !['/orders/{orderId}', '/internal/health'].includes(p)), '404, 503'],
  ['default as a code', { 'mandatory-response-codes': 'default' }, ALL.filter((p) => p !== '/v2/health'), 'default'],
  ['a list', { 'mandatory-response-codes': ['403', '400'] }, ALL.filter((p) => !['/orders', '/admin/audit'].includes(p)), '403, 400'],
  ['an empty string', { 'mandatory-response-codes': '' }, ALL, DEFAULT_CODES],
  ['null', { 'mandatory-response-codes': null }, ALL, DEFAULT_CODES],
])('apiq:OAR062 mandatory-response-codes: %s', async (_label, functionOptions, flagged, codes) => {
  expect(await findings(failPathFilter, functionOptions)).toEqual(sorted(flagged.map((p) => at(['paths', p, M, 'responses'], codes))));
});

test.each([
  ['an empty list', { paths: '' }, EVERY],
  ['one exact path', { paths: '/health' }, EVERY.filter((p) => p !== '/health')],
  ['a ** prefix', { paths: '**/health' }, EVERY.filter((p) => !p.endsWith('/health'))],
  ['a trailing **', { paths: '/orders/**' }, EVERY.filter((p) => !p.startsWith('/orders'))],
  ['/include of a trailing **', { paths: '/orders/**', pathValidationStrategy: '/include' }, ['/orders', '/orders/{orderId}', '/orders/{orderId}/lines']],
  ['include without slash', { paths: '/orders', pathValidationStrategy: 'include' }, ['/orders']],
  ['an unknown strategy', { paths: '/orders', pathValidationStrategy: 'only' }, EVERY.filter((p) => p !== '/orders')],
])('apiq:OAR062 paths and pathValidationStrategy: %s', async (_label, functionOptions, flagged) => {
  expect(await findings(failPathFilter, functionOptions)).toEqual(sorted(flagged.map((p) => at(['paths', p, M, 'responses']))));
});

test('apiq:OAR062 ok path filter document is compliant with the defaults and flags every evaluated path for an unused code', async () => {
  expect(await findings(okPathFilter)).toEqual([]);
  expect(await findings(okPathFilter, { 'mandatory-response-codes': '418' })).toEqual(sorted(ALL.map((p) => at(['paths', p, M, 'responses'], '418'))));
});

test.each([["2.0",300],["2.0",3000]])('apiq:OAR062 on a generated %s document with %i paths reports exactly the non-compliant operations', async (version, size) => {
  const expected = Array.from({ length: size }, (_v, i) => i).filter((i) => i % 13 === 6 || i % 7 === 3)
    .map((i) => at(['paths', `/catalog/sections/s${i}/items`, M, 'responses']));
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
