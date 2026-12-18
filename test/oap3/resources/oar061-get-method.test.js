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
const failExample31 = require('./OAR061/fail-example-31');
const okExample31 = require('./OAR061/ok-example-31');
const failExample320 = require('./OAR061/fail-example-320');
const okExample320 = require('./OAR061/ok-example-320');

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
  ['OpenAPI 3.1', failExample31, okExample31, [
    ['paths', '/accounts', M, 'responses'],
    ['paths', '/accounts/{accountId}', M, 'responses'],
    ['paths', '/ledgers', M, 'responses'],
    ['paths', '/reports', M],
    ['paths', '/ranges', M, 'responses'],
    ['paths', '/status/details', M, 'responses'],
  ]],
  ['OpenAPI 3.2', failExample320, okExample320, [
    ['paths', '/items', M, 'responses'],
    ['paths', '/items/{itemId}', M, 'responses'],
  ]],
])('apiq:OAR061 on %s reports exactly the non-compliant operations under paths', async (_label, fail, ok, expectedPaths) => {
  expect(await findings(fail)).toEqual(sorted(expectedPaths.map((p) => at(p))));
  expect(await findings(ok)).toEqual([]);
});

test.each([
  ['the rule default', undefined, ALL, DEFAULT_CODES],
  ['a single code', { 'mandatory-response-codes': '404' }, ALL.filter((p) => p !== '/orders/{orderId}'), '404'],
  ['a padded list', { 'mandatory-response-codes': ' 404 , 503 ' }, ALL.filter((p) => !['/orders/{orderId}', '/internal/health'].includes(p)), '404, 503'],
  ['a range in lowercase', { 'mandatory-response-codes': '2xx' }, ALL.filter((p) => p !== '/orders/{orderId}/lines'), '2xx'],
  ['default as a code', { 'mandatory-response-codes': 'default' }, ALL.filter((p) => p !== '/v2/health'), 'default'],
  ['a list', { 'mandatory-response-codes': ['403', '400'] }, ALL.filter((p) => !['/orders', '/admin/audit'].includes(p)), '403, 400'],
  ['duplicated codes', { 'mandatory-response-codes': '404,404' }, ALL.filter((p) => p !== '/orders/{orderId}'), '404'],
  ['a code nobody declares', { 'mandatory-response-codes': '299' }, ALL, '299'],
  ['an empty string', { 'mandatory-response-codes': '' }, ALL, DEFAULT_CODES],
  ['only spaces and commas', { 'mandatory-response-codes': ' , , ' }, ALL, DEFAULT_CODES],
  ['null', { 'mandatory-response-codes': null }, ALL, DEFAULT_CODES],
  ['a number', { 'mandatory-response-codes': 404 }, ALL.filter((p) => p !== '/orders/{orderId}'), '404'],
  ['a list with blanks and non-strings', { 'mandatory-response-codes': ['', null, ' 404 ', {}] }, ALL.filter((p) => p !== '/orders/{orderId}'), '404'],
])('apiq:OAR061 mandatory-response-codes: %s', async (_label, functionOptions, flagged, codes) => {
  expect(await findings(failPathFilter, functionOptions)).toEqual(sorted(flagged.map((p) => at(['paths', p, M, 'responses'], codes))));
});

test.each([
  ['an empty list', { paths: '' }, EVERY],
  ['one exact path', { paths: '/health' }, EVERY.filter((p) => p !== '/health')],
  ['a ** prefix', { paths: '**/health' }, EVERY.filter((p) => !p.endsWith('/health'))],
  ['a * segment', { paths: '/*/health' }, EVERY.filter((p) => !['/internal/health', '/v2/health'].includes(p))],
  ['a trailing **', { paths: '/orders/**' }, EVERY.filter((p) => !p.startsWith('/orders'))],
  ['a trailing *', { paths: '/orders/*' }, EVERY.filter((p) => p !== '/orders/{orderId}')],
  ['a path with a parameter', { paths: '/orders/{orderId}' }, EVERY.filter((p) => p !== '/orders/{orderId}')],
  ['another case', { paths: '/HEALTH' }, EVERY],
  ['a trailing slash', { paths: '/health/' }, EVERY],
  ['a list', { paths: ['/health', '/admin/audit'] }, EVERY.filter((p) => !['/health', '/admin/audit'].includes(p))],
  ['a number', { paths: 5 }, EVERY],
  ['null', { paths: null }, EVERY],
  ['everything', { paths: '**' }, []],
  ['/include', { paths: '/orders/**', pathValidationStrategy: '/include' }, ['/orders', '/orders/{orderId}', '/orders/{orderId}/lines']],
  ['include', { paths: '/orders/**', pathValidationStrategy: 'include' }, ['/orders', '/orders/{orderId}', '/orders/{orderId}/lines']],
  ['INCLUDE', { paths: '/orders/**', pathValidationStrategy: 'INCLUDE' }, ['/orders', '/orders/{orderId}', '/orders/{orderId}/lines']],
  ['a padded /Include', { paths: '/orders/**', pathValidationStrategy: ' /Include ' }, ['/orders', '/orders/{orderId}', '/orders/{orderId}/lines']],
  ['/include with an empty list', { paths: '', pathValidationStrategy: '/include' }, []],
  ['/include with the rule default paths', { pathValidationStrategy: '/include' }, ['/status', '/another']],
  ['/exclude', { paths: '/orders/**', pathValidationStrategy: '/exclude' }, EVERY.filter((p) => !p.startsWith('/orders'))],
  ['//include, which is not include', { paths: '/orders/**', pathValidationStrategy: '//include' }, EVERY.filter((p) => !p.startsWith('/orders'))],
  ['an empty strategy', { paths: '/orders/**', pathValidationStrategy: '' }, EVERY.filter((p) => !p.startsWith('/orders'))],
  ['a null strategy', { paths: '/orders/**', pathValidationStrategy: null }, EVERY.filter((p) => !p.startsWith('/orders'))],
  ['a numeric strategy', { paths: '/orders/**', pathValidationStrategy: 1 }, EVERY.filter((p) => !p.startsWith('/orders'))],
])('apiq:OAR061 paths and pathValidationStrategy: %s', async (_label, functionOptions, flagged) => {
  expect(await findings(failPathFilter, functionOptions)).toEqual(sorted(flagged.map((p) => at(['paths', p, M, 'responses']))));
});

test('apiq:OAR061 ok path filter document is compliant with the defaults and flags every evaluated path for an unused code', async () => {
  expect(await findings(okPathFilter)).toEqual([]);
  expect(await findings(okPathFilter, { 'mandatory-response-codes': '418' })).toEqual(sorted(ALL.map((p) => at(['paths', p, M, 'responses'], '418'))));
});

test('apiq:OAR061 skips extension keys under paths, reports null responses on the key and ignores operations that are not objects', async () => {
  const document = {
    openapi: '3.0.3',
    info: { title: 'Edge Paths API', version: '1.0.0' },
    paths: {
      'x-legacy-routes': { [M]: { responses: { 500: { description: 'Error' } } } },
      '/nulls': { [M]: { operationId: 'nullResponses', responses: null } },
      '/text': { [M]: 'not an operation' },
    },
  };
  expect(await findings(document)).toEqual([at(['paths', '/nulls', M, 'responses'])]);
});

test.each([["3.0.3",300],["3.0.3",3000],["3.1.0",300],["3.1.0",3000],["3.2.0",300],["3.2.0",3000]])('apiq:OAR061 on a generated %s document with %i paths reports exactly the non-compliant operations', async (version, size) => {
  const expected = Array.from({ length: size }, (_v, i) => i).filter((i) => i % 13 === 6 || i % 7 === 3)
    .map((i) => at(['paths', `/catalog/sections/s${i}/items`, M, 'responses']));
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
