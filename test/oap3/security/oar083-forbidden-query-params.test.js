const { linterForRule } = require('../../helpers/utils');

const forbiddenQueryParams = require('../../../functions/apq-forbidden-query-params');

const failExample = require('./OAR083/fail-example');
const okExample = require('./OAR083/ok-example');
const failExample31 = require('./OAR083/fail-example-31');
const okExample31 = require('./OAR083/ok-example-31');
const failExample320 = require('./OAR083/fail-example-320');
const okExample320 = require('./OAR083/ok-example-320');
const failParams = require('./OAR083/fail-params');
const okParams = require('./OAR083/ok-params');
const failVeryLarge = require('./OAR083/fail-very-large');
const okVeryLarge = require('./OAR083/ok-very-large');

const RULE = 'apiq:OAR083';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const forbidden = (path, name) => [['paths', ...path.map(String), 'name'], `OAR083: The parameter ${name} should not pass through this querystring`];

test('apiq:OAR083 should find errors', async () => {
  expect(await findings(failExample)).toEqual(sorted([
    forbidden(['/users', 'get', 'parameters', 1], 'email'),
    forbidden(['/users', 'post', 'parameters', 0], 'password'),
    forbidden(['/users/{userId}', 'parameters', 1], 'Password'),
    forbidden(['/sessions', 'head', 'parameters', 0], 'email'),
    forbidden(['/contacts', 'get', 'parameters', 0], 'email'),
    forbidden(['/contacts', 'trace', 'parameters', 0], 'email'),
  ]));
});

test('apiq:OAR083 should find no errors', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test('apiq:OAR083 should find errors in OpenAPI 3.1, also through referenced path items and parameters', async () => {
  expect(await findings(failExample31)).toEqual(sorted([
    forbidden(['/customers', 'get', 'parameters', 0], 'password'),
    forbidden(['/logins', 'parameters', 0], 'EMAIL'),
  ]));
});

test('apiq:OAR083 should find no errors in OpenAPI 3.1', async () => {
  expect(await findings(okExample31)).toEqual([]);
});

test('apiq:OAR083 should find errors in OpenAPI 3.2, in the query method and the additional operations', async () => {
  expect(await findings(failExample320)).toEqual(sorted([
    forbidden(['/events', 'query', 'parameters', 0], 'email'),
    forbidden(['/events', 'additionalOperations', 'PURGE', 'parameters', 0], 'password'),
  ]));
});

test('apiq:OAR083 should find no errors in OpenAPI 3.2', async () => {
  expect(await findings(okExample320)).toEqual([]);
});

test.each([
  ['the shipped options', undefined, [
    forbidden(['/examples', 'get', 'parameters', 0], 'email'), forbidden(['/accounts', 'get', 'parameters', 0], 'password'), forbidden(['/status', 'get', 'parameters', 0], 'email'),
  ]],
  ['two other parameters', { 'forbidden-query-params': 'token, apiKey' }, [
    forbidden(['/examples', 'get', 'parameters', 1], 'token'), forbidden(['/accounts', 'put', 'parameters', 0], 'Token'), forbidden(['/accounts/{accountId}', 'get', 'parameters', 0], 'apiKey'),
  ]],
  ['a list in another case', { 'forbidden-query-params': ['TOKEN'] }, [
    forbidden(['/examples', 'get', 'parameters', 1], 'token'), forbidden(['/accounts', 'put', 'parameters', 0], 'Token'),
  ]],
  ['a blank list', { 'forbidden-query-params': '' }, []],
  ['an option of another type', { 'forbidden-query-params': 7 }, []],
  ['the Sonar defaults', { paths: '/examples', pathValidationStrategy: '/include' }, [forbidden(['/examples', 'get', 'parameters', 0], 'email')]],
  ['an included wildcard segment', { 'forbidden-query-params': 'apiKey', paths: '/accounts/*', pathValidationStrategy: 'include' }, [
    forbidden(['/accounts/{accountId}', 'get', 'parameters', 0], 'apiKey'),
  ]],
  ['an included path and the paths below it', { paths: '/accounts/**', pathValidationStrategy: '/include' }, [forbidden(['/accounts', 'get', 'parameters', 0], 'password')]],
  ['an excluded path', { paths: '/status', pathValidationStrategy: '/exclude' }, [
    forbidden(['/examples', 'get', 'parameters', 0], 'email'), forbidden(['/accounts', 'get', 'parameters', 0], 'password'),
  ]],
  ['an include strategy without paths', { pathValidationStrategy: '/include' }, []],
])('apiq:OAR083 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(expected));
});

test('apiq:OAR083 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test('apq-forbidden-query-params skips what is not a path item, an operation or a named query parameter', () => {
  const context = { path: ['paths'], rule: { name: 'apiq:OAR083' } };
  const paths = {
    '/a': null,
    '/b': { parameters: 'not a list', get: 'not an operation', additionalOperations: 'not a map' },
    '/c': { additionalOperations: { PURGE: null, COPY: { parameters: [null, { in: 'query', name: 3 }, { in: 'query', name: 'EMAIL' }] } } },
    'x-routes': { get: { parameters: [{ in: 'query', name: 'email' }] } },
  };
  expect(forbiddenQueryParams(undefined, { 'forbidden-query-params': 'email' }, context)).toEqual([]);
  expect(forbiddenQueryParams(paths, undefined, context)).toEqual([]);
  expect(forbiddenQueryParams(paths, { 'forbidden-query-params': ['email', 4] }, context)).toEqual([
    { message: 'OAR083: The parameter EMAIL should not pass through this querystring', path: ['paths', '/c', 'additionalOperations', 'COPY', 'parameters', 2, 'name'] },
  ]);
});

test.each([['3.0.3', 300], ['3.0.3', 3000], ['3.1.0', 300], ['3.1.0', 3000], ['3.2.0', 300], ['3.2.0', 3000]])('apiq:OAR083 on a generated %s document with %i paths', async (version, size) => {
  const indexes = Array.from({ length: size }, (_v, i) => i);
  const expected = [
    ...indexes.filter((i) => i % 11 === 5).map((i) => forbidden([`/directory/people/u${i}`, 'get', 'parameters', 1], 'email')),
    ...indexes.filter((i) => i % 11 !== 5 && i % 17 === 8).map((i) => forbidden([`/directory/people/u${i}`, 'parameters', 0], 'password')),
  ];
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
