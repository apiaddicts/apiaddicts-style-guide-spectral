const { linterForRule } = require('../../helpers/utils');

const requestHeaders = require('../../../functions/apq-request-headers');

const failExample = require('./OAR033/fail-example');
const okExample = require('./OAR033/ok-example');
const failExample31 = require('./OAR033/fail-example-31');
const okExample31 = require('./OAR033/ok-example-31');
const failExample320 = require('./OAR033/fail-example-320');
const okExample320 = require('./OAR033/ok-example-320');
const failParams = require('./OAR033/fail-params');
const okParams = require('./OAR033/ok-params');
const failVeryLarge = require('./OAR033/fail-very-large');
const okVeryLarge = require('./OAR033/ok-very-large');

const RULE = 'apiq:OAR033';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const notAllowed = (path, name) => [['paths', ...path.map(String), 'name'], `OAR033: Header ${name} is not allowed`];
const mustBeRequired = (path, name) => [['paths', ...path.map(String), 'name'], `OAR033: '${name}' header must be required`];
const required = (path, names) => [['paths', ...path], `OAR033: Headers [${names}] are required`];

const SONAR = { 'mandatory-headers': 'x-api-key', 'allowed-headers': 'x-api-key, traceId, dateTime', 'path-exclusions': '/status' };
const ORDER_ID = '/orders/{orderId}';

test('apiq:OAR033 should find errors', async () => {
  expect(await findings(failExample)).toEqual(sorted([
    notAllowed(['/pets', 'get', 'parameters', 1], 'Accept'),
    notAllowed(['/pets', 'post', 'parameters', 0], 'content-type'),
    notAllowed(['/pets', 'head', 'parameters', 0], 'ACCEPT'),
    notAllowed(['/pets/{petId}', 'parameters', 1], 'Authorization'),
    notAllowed(['/pets/{petId}', 'put', 'parameters', 0], 'Accept'),
  ]));
});

test('apiq:OAR033 should find no errors', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test('apiq:OAR033 should find errors in OpenAPI 3.1, also through referenced path items and parameters', async () => {
  expect(await findings(failExample31)).toEqual(sorted([
    notAllowed(['/samples', 'get', 'parameters', 0], 'authorization'),
    notAllowed(['/results', 'parameters', 0], 'Content-Type'),
  ]));
});

test('apiq:OAR033 should find no errors in OpenAPI 3.1', async () => {
  expect(await findings(okExample31)).toEqual([]);
});

test('apiq:OAR033 should find errors in OpenAPI 3.2, in the query method and the additional operations', async () => {
  expect(await findings(failExample320)).toEqual(sorted([
    notAllowed(['/events', 'query', 'parameters', 0], 'Authorization'),
    notAllowed(['/events', 'additionalOperations', 'LINK', 'parameters', 0], 'Accept'),
  ]));
});

test('apiq:OAR033 should find no errors in OpenAPI 3.2', async () => {
  expect(await findings(okExample320)).toEqual([]);
});

test.each([
  ['the shipped options', undefined, [notAllowed([ORDER_ID, 'put', 'parameters', 0], 'Accept')]],
  ['the Sonar defaults', SONAR, [
    notAllowed(['/orders', 'post', 'parameters', 0], 'X-Debug'),
    mustBeRequired([ORDER_ID, 'get', 'parameters', 0], 'x-api-key'),
    required([ORDER_ID, 'delete'], 'x-api-key'),
    notAllowed([ORDER_ID, 'put', 'parameters', 0], 'Accept'),
    required([ORDER_ID, 'put'], 'x-api-key'),
  ]],
  ['a mandatory header', { 'mandatory-headers': 'x-api-key' }, [
    mustBeRequired([ORDER_ID, 'get', 'parameters', 0], 'x-api-key'),
    required([ORDER_ID, 'delete'], 'x-api-key'),
    notAllowed([ORDER_ID, 'put', 'parameters', 0], 'Accept'),
    required([ORDER_ID, 'put'], 'x-api-key'),
    required(['/status', 'get'], 'x-api-key'),
    required(['/status/live', 'get'], 'x-api-key'),
  ]],
  ['padded mandatory headers in another case', { 'mandatory-headers': ' X-Api-Key , traceId ' }, [
    mustBeRequired(['/orders', 'get', 'parameters', 0], 'traceId'),
    required(['/orders', 'post'], 'traceId'),
    mustBeRequired([ORDER_ID, 'get', 'parameters', 0], 'x-api-key'),
    required([ORDER_ID, 'get'], 'traceId'),
    required([ORDER_ID, 'delete'], 'X-Api-Key, traceId'),
    notAllowed([ORDER_ID, 'put', 'parameters', 0], 'Accept'),
    required([ORDER_ID, 'put'], 'X-Api-Key, traceId'),
    required(['/status', 'get'], 'X-Api-Key, traceId'),
    required(['/status/live', 'get'], 'X-Api-Key, traceId'),
    required(['/statuses', 'get'], 'traceId'),
    required(['/customers', 'get'], 'traceId'),
  ]],
  ['allowed headers as a list', { 'allowed-headers': ['x-api-key', 'traceId'] }, [
    notAllowed(['/orders', 'post', 'parameters', 0], 'X-Debug'),
    notAllowed([ORDER_ID, 'put', 'parameters', 0], 'Accept'),
    notAllowed(['/customers', 'get', 'parameters', 1], 'dateTime'),
  ]],
  ['no forbidden headers', { 'forbidden-headers': '' }, []],
  ['other forbidden headers in another case', { 'forbidden-headers': 'x-debug, DATETIME' }, [
    notAllowed(['/orders', 'post', 'parameters', 0], 'X-Debug'),
    notAllowed(['/customers', 'get', 'parameters', 1], 'dateTime'),
  ]],
  ['a path exclusion, which also skips the paths below it', { 'mandatory-headers': 'x-api-key', 'path-exclusions': '/status' }, [
    mustBeRequired([ORDER_ID, 'get', 'parameters', 0], 'x-api-key'),
    required([ORDER_ID, 'delete'], 'x-api-key'),
    notAllowed([ORDER_ID, 'put', 'parameters', 0], 'Accept'),
    required([ORDER_ID, 'put'], 'x-api-key'),
  ]],
  ['path exclusions as a list, compared with case', { 'mandatory-headers': 'x-api-key', 'path-exclusions': ['/orders', '/STATUS'] }, [
    required(['/status', 'get'], 'x-api-key'),
    required(['/status/live', 'get'], 'x-api-key'),
  ]],
  ['an option of another type', { 'mandatory-headers': 3 }, [notAllowed([ORDER_ID, 'put', 'parameters', 0], 'Accept')]],
])('apiq:OAR033 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(expected));
});

test('apiq:OAR033 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test('apq-request-headers skips what is not a path item, an operation or a named header parameter', () => {
  const context = { path: ['paths'], rule: { name: 'apiq:OAR033' } };
  const paths = {
    '/a': null,
    '/b': {
      parameters: 'not a list',
      get: { parameters: [null, { in: 'header', name: 7 }, { in: 'header', name: 'x-api-key', required: 'true' }] },
      put: 'not an operation',
      additionalOperations: { LINK: null, COPY: { responses: {} } },
    },
    '/c': { additionalOperations: 'not a map' },
    'x-routes': { get: {} },
  };
  expect(requestHeaders(undefined, { 'mandatory-headers': 'x-api-key' }, context)).toEqual([]);
  expect(requestHeaders(paths, undefined, context)).toEqual([]);
  expect(requestHeaders(paths, { 'mandatory-headers': ['x-api-key', 5] }, context)).toEqual([
    { message: "OAR033: 'x-api-key' header must be required", path: ['paths', '/b', 'get', 'parameters', 2, 'name'] },
    { message: 'OAR033: Headers [x-api-key] are required', path: ['paths', '/b', 'additionalOperations', 'COPY'] },
  ]);
});

test.each([['3.0.3', 300], ['3.0.3', 3000], ['3.1.0', 300], ['3.1.0', 3000], ['3.2.0', 300], ['3.2.0', 3000]])('apiq:OAR033 on a generated %s document with %i paths', async (version, size) => {
  const indexes = Array.from({ length: size }, (_v, i) => i);
  const expected = [
    ...indexes.filter((i) => i % 11 === 5).map((i) => notAllowed([`/billing/invoices/i${i}`, 'get', 'parameters', 1], 'Accept')),
    ...indexes.filter((i) => i % 11 !== 5 && i % 17 === 8).map((i) => notAllowed([`/billing/invoices/i${i}`, 'parameters', 0], 'authorization')),
  ];
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
