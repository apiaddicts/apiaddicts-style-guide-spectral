const { linterForRule } = require('../../helpers/utils');

const okExample = require('./OAR030/ok-example');
const failExample = require('./OAR030/fail-example');
const failMissingMethod = require('./OAR030/fail-missing-method');
const failEmptyPaths = require('./OAR030/fail-empty-paths');
const okExample31 = require('./OAR030/ok-example-31');
const failExample31 = require('./OAR030/fail-example-31');
const okExample320 = require('./OAR030/ok-example-320');
const failExample320 = require('./OAR030/fail-example-320');

const failVeryLarge = require('./OAR030/fail-very-large');
const okVeryLarge = require('./OAR030/ok-very-large');
const RULE = 'apiq:OAR030';
const notDeclared = (endpoint, path = ['paths']) => [path, `OAR030: The status endpoint '${endpoint}' must be declared.`];
const noMethod = (endpoint, method) => [['paths', endpoint], `OAR030: The status endpoint '${endpoint}' must support the '${method}' method.`];

let linter;
const linters = new Map();
const withOptions = async (functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, { functionOptions }));
  return linters.get(key);
};
const findings = async (document, functionOptions) => {
  const custom = functionOptions === undefined ? linter : await withOptions(functionOptions);
  return (await custom.run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]);
};

beforeAll(async () => {
  linter = await linterForRule(RULE);
});

test.each([
  ['OpenAPI 3.0 with GET /status', okExample],
  ['OpenAPI 3.1 with /status reached through components.pathItems', okExample31],
  ['OpenAPI 3.2 with GET, query and additionalOperations on /status', okExample320],
])('apiq:OAR030 finds no errors: %s', async (_label, document) => {
  expect(await findings(document)).toEqual([]);
});

test.each([
  ['/status missing next to /statuses, /status/details, /Status, /status/ and /internal/status', failExample, [notDeclared('/status')]],
  ['/status without GET, ignoring x-get, query and additionalOperations before 3.2', failMissingMethod, [noMethod('/status', 'GET')]],
  ['empty paths', failEmptyPaths, [notDeclared('/status')]],
  ['OpenAPI 3.1 without paths, only webhooks and an unused path item', failExample31, [notDeclared('/status', [])]],
  ['OpenAPI 3.2 whose GET is only listed in additionalOperations', failExample320, [noMethod('/status', 'GET')]],
])('apiq:OAR030 reports %s', async (_label, document, expected) => {
  expect(await findings(document)).toEqual(expected);
});

describe('apiq:OAR030 status-endpoint option', () => {
  test.each([
    ['/status/details', { 'status-endpoint': '/status/details' }, []],
    ['a padded path', { 'status-endpoint': '  /status/details\t' }, []],
    ['a path in another case', { 'status-endpoint': '/STATUS' }, [notDeclared('/STATUS')]],
    ['a path without the leading slash', { 'status-endpoint': 'status' }, [notDeclared('status')]],
    ['a path with a trailing slash', { 'status-endpoint': '/status/' }, [notDeclared('/status/')]],
    ['a path that is not declared', { 'status-endpoint': '/healthz' }, [notDeclared('/healthz')]],
    ['an empty string, which falls back to /status', { 'status-endpoint': '' }, []],
    ['only spaces, which fall back to /status', { 'status-endpoint': '   ' }, []],
    ['null, which falls back to /status', { 'status-endpoint': null }, []],
    ['a number, which falls back to /status', { 'status-endpoint': 7 }, []],
    ['a list, which falls back to /status', { 'status-endpoint': ['/healthz'] }, []],
  ])('%s on OpenAPI 3.0', async (_label, functionOptions, expected) => {
    expect(await findings(okExample, functionOptions)).toEqual(expected);
  });

  test.each([
    ['/health with HEAD, through a chained path item $ref', { 'status-endpoint': '/health', method: 'head' }, []],
    ['/health with the default GET', { 'status-endpoint': '/health' }, [noMethod('/health', 'GET')]],
    ['/statuses, which only the 3.0 fail document declares', { 'status-endpoint': '/statuses' }, [notDeclared('/statuses')]],
  ])('%s on OpenAPI 3.1', async (_label, functionOptions, expected) => {
    expect(await findings(okExample31, functionOptions)).toEqual(expected);
  });

  test('the paths the fail document does declare satisfy the rule when configured', async () => {
    expect(await findings(failExample, { 'status-endpoint': '/statuses' })).toEqual([]);
    expect(await findings(failExample, { 'status-endpoint': '/internal/status' })).toEqual([]);
    expect(await findings(failExample, { 'status-endpoint': '/orders/{status}' })).toEqual([]);
    expect(await findings(failExample, { 'status-endpoint': '/ping' })).toEqual([notDeclared('/ping')]);
  });
});

describe('apiq:OAR030 method option', () => {
  test.each([
    ['get', []],
    ['GET', []],
    [' Get ', []],
    ['query', []],
    ['QUERY', []],
    ['purge', []],
    ['Purge', []],
    [' link ', []],
    ['copy', [noMethod('/status', 'COPY')]],
    ['post', [noMethod('/status', 'POST')]],
    ['head', [noMethod('/status', 'HEAD')]],
    ['trace', [noMethod('/status', 'TRACE')]],
    ['', []],
    [null, []],
    [5, []],
    [['post'], []],
  ])('method %p on OpenAPI 3.2', async (method, expected) => {
    expect(await findings(okExample320, { method })).toEqual(expected);
  });

  test.each([
    ['head', []],
    ['post', []],
    ['HEAD', []],
    ['query', [noMethod('/status', 'QUERY')]],
    ['purge', [noMethod('/status', 'PURGE')]],
    ['x-get', [noMethod('/status', 'X-GET')]],
    ['options', [noMethod('/status', 'OPTIONS')]],
  ])('method %p on OpenAPI 3.0 ignores query, additionalOperations and extensions', async (method, expected) => {
    expect(await findings(failMissingMethod, { method })).toEqual(expected);
  });

  test.each([
    ['query', []],
    ['purge', []],
    ['get', [noMethod('/status', 'GET')]],
    ['delete', [noMethod('/status', 'DELETE')]],
  ])('method %p on OpenAPI 3.2 does not take a fixed method from additionalOperations', async (method, expected) => {
    expect(await findings(failExample320, { method })).toEqual(expected);
  });

  test('both options together on OpenAPI 3.2', async () => {
    expect(await findings(okExample320, { 'status-endpoint': '/items', method: 'query' })).toEqual([]);
    expect(await findings(okExample320, { 'status-endpoint': '/items', method: 'purge' })).toEqual([noMethod('/items', 'PURGE')]);
    expect(await findings(okExample320, { 'status-endpoint': '/health', method: 'query' })).toEqual([notDeclared('/health')]);
  });
});

test.each([
  ['a null path item', { '/status': null }, [noMethod('/status', 'GET')]],
  ['a path item that is not an object', { '/status': 'up' }, [noMethod('/status', 'GET')]],
  ['a null operation', { '/status': { get: null } }, [noMethod('/status', 'GET')]],
  ['null paths', null, [notDeclared('/status')]],
  ['paths that are not an object', 'none', [notDeclared('/status')]],
])('apiq:OAR030 handles %s', async (_label, paths, expected) => {
  expect(await findings({ openapi: '3.0.3', info: { title: 'Edge Status API', version: '1.0.0' }, paths })).toEqual(expected);
});

test.each([["3.0.3",300],["3.0.3",3000],["3.1.0",300],["3.1.0",3000],["3.2.0",300],["3.2.0",3000]])('apiq:OAR030 on a generated %s document with %i look-alike status paths', async (version, size) => {
  expect(await findings(failVeryLarge(version, size))).toEqual([notDeclared('/status')]);
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
  expect(await findings(okVeryLarge(version, size), { method: 'post' })).toEqual([noMethod('/status', 'POST')]);
});
