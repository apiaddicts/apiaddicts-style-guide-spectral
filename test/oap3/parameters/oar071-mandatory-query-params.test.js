const { linterForRule } = require('../../helpers/utils');

const mandatoryQueryParams = require('../../../functions/apq-mandatory-query-params');

const failExample = require('./OAR071/fail-example');
const okExample = require('./OAR071/ok-example');
const failExample31 = require('./OAR071/fail-example-31');
const okExample31 = require('./OAR071/ok-example-31');
const failExample320 = require('./OAR071/fail-example-320');
const okExample320 = require('./OAR071/ok-example-320');
const failParams = require('./OAR071/fail-params');
const okParams = require('./OAR071/ok-params');
const failVeryLarge = require('./OAR071/fail-very-large');
const okVeryLarge = require('./OAR071/ok-very-large');

const RULE = 'apiq:OAR071';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const missingOn = (path, missing, onParameters) => [['paths', path, 'get', ...(onParameters ? ['parameters'] : [])], `OAR071: Query parameters ${missing} must be defined`];
const ALL = 'param1, param2, param3';

test('apiq:OAR071 should find errors', async () => {
  expect(await findings(failExample)).toEqual(sorted([
    missingOn('/items', 'param2', true),
    missingOn('/items/{itemId}', ALL, false),
    missingOn('/reports', 'param3', true),
  ]));
});

test('apiq:OAR071 should find no errors', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test('apiq:OAR071 should find errors in OpenAPI 3.1, also through referenced path items and parameters', async () => {
  expect(await findings(failExample31)).toEqual(sorted([missingOn('/vehicles', 'param3', true), missingOn('/drivers', ALL, false)]));
});

test('apiq:OAR071 should find no errors in OpenAPI 3.1', async () => {
  expect(await findings(okExample31)).toEqual([]);
});

test('apiq:OAR071 should find errors in OpenAPI 3.2, only in the get operation', async () => {
  expect(await findings(failExample320)).toEqual([missingOn('/events', 'param2', true)]);
});

test('apiq:OAR071 should find no errors in OpenAPI 3.2', async () => {
  expect(await findings(okExample320)).toEqual([]);
});

test.each([
  ['the shipped options', undefined, [
    missingOn('/orders', ALL, true), missingOn('/examples', 'param2, param3', true), missingOn('/examples/{exampleId}', ALL, false), missingOn('/v1/examples', ALL, false),
  ]],
  ['two other parameters', { 'mandatory-query-params': '$top, $skip' }, [
    missingOn('/orders', '$skip', true), missingOn('/examples', '$top, $skip', true), missingOn('/examples/{exampleId}', '$top, $skip', false),
    missingOn('/status', '$top, $skip', true), missingOn('/v1/examples', '$top, $skip', false),
  ]],
  ['a list', { 'mandatory-query-params': ['$top'] }, [
    missingOn('/examples', '$top', true), missingOn('/examples/{exampleId}', '$top', false), missingOn('/status', '$top', true), missingOn('/v1/examples', '$top', false),
  ]],
  ['a blank list', { 'mandatory-query-params': '' }, []],
  ['an option of another type', { 'mandatory-query-params': 7 }, []],
  ['padded and repeated names', { 'mandatory-query-params': ' param1 ,, param1 ' }, [
    missingOn('/orders', 'param1', true), missingOn('/examples/{exampleId}', 'param1', false), missingOn('/v1/examples', 'param1', false),
  ]],
  ['a name in another case', { 'mandatory-query-params': 'PARAM1' }, [
    missingOn('/orders', 'PARAM1', true), missingOn('/examples', 'PARAM1', true), missingOn('/examples/{exampleId}', 'PARAM1', false),
    missingOn('/status', 'PARAM1', true), missingOn('/v1/examples', 'PARAM1', false),
  ]],
  ['the Sonar defaults', { paths: '/examples', pathValidationStrategy: '/include' }, [missingOn('/examples', 'param2, param3', true)]],
  ['an included wildcard segment', { paths: '/examples/*', pathValidationStrategy: 'include' }, [missingOn('/examples/{exampleId}', ALL, false)]],
  ['an included path at any depth', { paths: '**/examples', pathValidationStrategy: 'INCLUDE' }, [
    missingOn('/examples', 'param2, param3', true), missingOn('/v1/examples', ALL, false),
  ]],
  ['two excluded paths as a list', { paths: ['/status', '/examples'], pathValidationStrategy: '/exclude' }, [
    missingOn('/orders', ALL, true), missingOn('/examples/{exampleId}', ALL, false), missingOn('/v1/examples', ALL, false),
  ]],
  ['an include strategy without paths', { pathValidationStrategy: '/include' }, []],
])('apiq:OAR071 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(expected));
});

test('apiq:OAR071 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test('apq-mandatory-query-params skips what is not a path item, an operation or a named query parameter', () => {
  const context = { path: ['paths'], rule: { name: 'apiq:OAR071' } };
  const paths = {
    '/a': null,
    '/b': { get: 'not an operation' },
    '/c': { parameters: { name: 'param1' }, get: { parameters: [null, { in: 'query', name: 5 }, { in: 'query', name: ' param1 ' }] } },
  };
  expect(mandatoryQueryParams(undefined, { 'mandatory-query-params': 'param1' }, context)).toEqual([]);
  expect(mandatoryQueryParams(paths, undefined, context)).toEqual([]);
  expect(mandatoryQueryParams(paths, { 'mandatory-query-params': ['param1', 3, 'param2'] }, context)).toEqual([
    { message: 'OAR071: Query parameters param2 must be defined', path: ['paths', '/c', 'get', 'parameters'] },
  ]);
});

test.each([['3.0.3', 300], ['3.0.3', 3000], ['3.1.0', 300], ['3.1.0', 3000], ['3.2.0', 300], ['3.2.0', 3000]])('apiq:OAR071 on a generated %s document with %i paths', async (version, size) => {
  const indexes = Array.from({ length: size }, (_v, i) => i);
  const expected = [
    ...indexes.filter((i) => i % 11 === 5).map((i) => missingOn(`/catalog/products/p${i}`, ALL, false)),
    ...indexes.filter((i) => i % 11 !== 5 && i % 17 === 8).map((i) => missingOn(`/catalog/products/p${i}`, 'param2', true)),
  ];
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
