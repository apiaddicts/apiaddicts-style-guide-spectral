const { Document } = require('@stoplight/spectral-core');
const Parsers = require('@stoplight/spectral-parsers');
const { linterForRule } = require('../../helpers/utils');

let linter;

const oar061fail = require('./OAR061/fail-example');
const oar061ok = require('./OAR061/ok-example');
const oar061failMissingResponses = require('./OAR061/fail-missing-responses');
const oar061failOnlyNonMandatory = require('./OAR061/fail-only-non-mandatory');
const oar061okMultipleMandatoryCodes = require('./OAR061/ok-multiple-mandatory-codes');
const oar061failMixedPaths = require('./OAR061/fail-mixed-paths');
const oar061okExcludedStatusPath = require('./OAR061/ok-excluded-status-path');
const oar061okExcludedAnotherPath = require('./OAR061/ok-excluded-another-path');
const oar061okRefResponses = require('./OAR061/ok-ref-responses');

const failPathFilter = require('./OAR061/fail-path-filter');
const okPathFilter = require('./OAR061/ok-path-filter');
const failVeryLarge = require('./OAR061/fail-very-large');
const okVeryLarge = require('./OAR061/ok-very-large');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR061');
  return linter;
});

test('apiq:OAR061 should find errors', () => {
  return linter.run(oar061fail).then((results) => {
    expect(results.length).toBeGreaterThanOrEqual(1);
  });
});

test('apiq:OAR061 should find no errors', () => {
  return linter.run(oar061ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR061 respects a mandatory-response-codes functionOptions override', async () => {
  const customLinter = await linterForRule('apiq:OAR061', {
    functionOptions: { 'mandatory-response-codes': '200, 202, 206, 400' },
  });

  return customLinter.run(oar061fail).then((results) => {
    expect(results.length).toBe(2);
  });
});

test('apiq:OAR061 respects a paths/pathValidationStrategy functionOptions override', async () => {
  const customLinter = await linterForRule('apiq:OAR061', {
    functionOptions: { paths: '/status, /another, /pets', pathValidationStrategy: '/exclude' },
  });

  return customLinter.run(oar061fail).then((results) => {
    expect(results.length).toBe(2);
  });
});

test('apiq:OAR061 does not flag an operation that declares more than one mandatory code at once', () => {
  const spec = {
    swagger: '2.0',
    info: { version: '1.0.0', title: 'Petstore' },
    paths: {
      '/pets': {
        get: {
          responses: {
            200: { description: 'ok' },
            202: { description: 'accepted' },
          },
        },
      },
    },
  };

  return linter.run(spec).then((results) => {
    expect(results.length).toBe(0);
  });
});

test.each([
  ['a GET operation with responses entirely missing', oar061failMissingResponses],
  ['a GET operation whose only response code is non-mandatory', oar061failOnlyNonMandatory],
])('apiq:OAR061 flags %s', (_label, fixture) => {
  return linter.run(fixture).then((results) => {
    expect(results.length).toBe(1);
  });
});

test('apiq:OAR061 does not double-count a GET declaring multiple mandatory codes at once', () => {
  return linter.run(oar061okMultipleMandatoryCodes).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR061 flags exactly the non-compliant path in a multi-path document', () => {
  return linter.run(oar061failMixedPaths).then((results) => {
    expect(results.length).toBe(1);
  });
});

test.each([
  ['/status', oar061okExcludedStatusPath],
  ['/another', oar061okExcludedAnotherPath],
])('apiq:OAR061 silently excludes the default-excluded path %s', (_label, fixture) => {
  return linter.run(fixture).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR061 resolves a whole responses object reached via $ref and does not false-positive', async () => {
  const document = new Document(
    JSON.stringify(oar061okRefResponses),
    Parsers.Json,
    'ok-ref-responses.js',
  );
  const results = await linter.run(document);
  expect(results.length).toBe(0);
});

const RULE = 'apiq:OAR061';
const M = 'get';
const DEFAULT_CODES = '200, 202, 206';
const EVERY = ["/orders","/orders/{orderId}","/orders/{orderId}/lines","/internal/health","/v2/health","/health","/status","/another","/admin/audit"];
const ALL = ["/orders","/orders/{orderId}","/orders/{orderId}/lines","/internal/health","/v2/health","/health","/admin/audit"];
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const at = (p, codes = DEFAULT_CODES) => [p.map(String), `OAR061: At least one of these response codes must be defined: ${codes}.`];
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
])('apiq:OAR061 mandatory-response-codes: %s', async (_label, functionOptions, flagged, codes) => {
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
])('apiq:OAR061 paths and pathValidationStrategy: %s', async (_label, functionOptions, flagged) => {
  expect(await findings(failPathFilter, functionOptions)).toEqual(sorted(flagged.map((p) => at(['paths', p, M, 'responses']))));
});

test('apiq:OAR061 ok path filter document is compliant with the defaults and flags every evaluated path for an unused code', async () => {
  expect(await findings(okPathFilter)).toEqual([]);
  expect(await findings(okPathFilter, { 'mandatory-response-codes': '418' })).toEqual(sorted(ALL.map((p) => at(['paths', p, M, 'responses'], '418'))));
});

test.each([["2.0",300],["2.0",3000]])('apiq:OAR061 on a generated %s document with %i paths reports exactly the non-compliant operations', async (version, size) => {
  const expected = Array.from({ length: size }, (_v, i) => i).filter((i) => i % 13 === 6 || i % 7 === 3)
    .map((i) => at(['paths', `/catalog/sections/s${i}/items`, M, 'responses']));
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
