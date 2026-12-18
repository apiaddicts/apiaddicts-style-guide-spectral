const { Document } = require('@stoplight/spectral-core');
const Parsers = require('@stoplight/spectral-parsers');
const { linterForRule } = require('../../helpers/utils');
const verbPathWords = require('../../../functions/apq-verb-path-words');

const failExample = require('./OAR103/fail-example');
const okExample = require('./OAR103/ok-example');
const failExample31 = require('./OAR103/fail-example-31');
const okExample31 = require('./OAR103/ok-example-31');
const failExample320 = require('./OAR103/fail-example-320');
const okExample320 = require('./OAR103/ok-example-320');
const failVeryLarge = require('./OAR103/fail-very-large');
const okVeryLarge = require('./OAR103/ok-very-large');

const RULE = 'apiq:OAR103';
const M = 'get';
const at = (key, segment, where = ['paths', key, M]) => [where, `OAR103: GET request should not be used on the path '${key}' because it contains '${segment}'.`];
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const flaggedAs = (entries) => sorted(entries.map(([key, segment]) => at(key, segment)));
const asDocument = (value, name) => new Document(JSON.stringify(value, null, 2), Parsers.Json, name);

const DEFAULT_FAIL = [
  ['/work-orders/get', 'get'],
  ['/work-orders/{workOrderId}/delete', 'delete'],
  ['/work-orders/Get', 'Get'],
  ['/work-orders/{delete}', '{delete}'],
  ['/technicians/DELETE/', 'DELETE'],
  ['//crews//get', 'get'],
  ['/get/{workOrderId}/delete', 'get'],
];
const GET_ONLY = [['/work-orders/get', 'get'], ['/work-orders/Get', 'Get'], ['//crews//get', 'get'], ['/get/{workOrderId}/delete', 'get']];

test('apiq:OAR103 reports each GET operation whose path has a segment or a path parameter named like a word to exclude', async () => {
  expect(await findings(failExample)).toEqual(flaggedAs(DEFAULT_FAIL));
});

test('apiq:OAR103 accepts look-alike segments, other methods, extension keys and the root path', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test.each([
  ['the Sonar default', 'get,delete', DEFAULT_FAIL],
  ['one word', 'get', GET_ONLY],
  ['other words', 'delete,find', [
    ['/work-orders/{workOrderId}/delete', 'delete'],
    ['/work-orders/{delete}', '{delete}'],
    ['/technicians/DELETE/', 'DELETE'],
    ['/get/{workOrderId}/delete', 'delete'],
    ['/work-orders/find', 'find'],
  ]],
  ['padded words in another case', ' GET , Delete ', DEFAULT_FAIL],
  ['a list', ['find', ' get '], [...GET_ONLY, ['/work-orders/find', 'find']]],
  ['empty items', ',,find,,', [['/work-orders/find', 'find']]],
  ['a blank value', '', []],
  ['a value of another type', 7, []],
  ['null', null, []],
])('apiq:OAR103 words-to-exclude: %s', async (_label, words, flagged) => {
  expect(await findings(failExample, { 'words-to-exclude': words })).toEqual(flaggedAs(flagged));
});

test('apiq:OAR103 on OpenAPI 3.1 reports a path item reached through components.pathItems on its definition and skips webhooks and callbacks', async () => {
  expect(await findings(asDocument(failExample31, 'fail-example-31.json'))).toEqual(sorted([
    at('/inspections/{Get}', '{Get}'),
    at('/inspections/{inspectionId}/Delete', 'Delete'),
    at('/inspections/archive/get', 'get', ['components', 'pathItems', 'ArchiveItem', M]),
  ]));
  expect(await findings(asDocument(okExample31, 'ok-example-31.json'))).toEqual([]);
});

test('apiq:OAR103 on OpenAPI 3.2 checks only the GET operations, never query or additionalOperations', async () => {
  expect(await findings(failExample320)).toEqual(flaggedAs([['/parcels/get', 'get'], ['/parcels/{parcelId}/delete', 'delete']]));
  expect(await findings(okExample320)).toEqual([]);
});

test.each([["3.0.3",300],["3.0.3",3000],["3.1.0",300],["3.2.0",300],["3.2.0",3000]])('apiq:OAR103 on a generated %s document with %i paths reports exactly the non-compliant operations', async (version, size) => {
  const expected = Array.from({ length: size }, (_v, i) => i).flatMap((i) => {
    if (i % 11 === 4) return [at(`/regions/r${i}/get`, 'get')];
    if (i % 17 === 9) return [at(`/regions/r${i}/sites/{Delete}`, '{Delete}')];
    return [];
  });
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});

const context = { rule: { name: RULE }, path: ['paths'] };

test.each([
  ['no options', undefined],
  ['no method', { 'words-to-exclude': 'get' }],
  ['a method of another type', { method: 7, 'words-to-exclude': 'get' }],
  ['a blank method', { method: ' ', 'words-to-exclude': 'get' }],
])('apq-verb-path-words reports nothing with %s', (_label, options) => {
  expect(verbPathWords({ '/work-orders/get': { get: {} } }, options, context)).toEqual([]);
});

test.each([[null], [[]], ['paths'], [3]])('apq-verb-path-words ignores a paths value that is not an object: %p', (paths) => {
  expect(verbPathWords(paths, { method: 'get', 'words-to-exclude': 'get' }, context)).toEqual([]);
});

test('apq-verb-path-words skips path items and operations that are not objects, empty parameter names and blank paths', () => {
  const paths = {
    '/a/get': null,
    '/b/get': { get: true },
    '/c/get': { get: [] },
    '/d/get': ['get'],
    '/e/{}': { get: {} },
    '///': { get: {} },
    '/f/get': { get: {} },
  };
  expect(verbPathWords(paths, { method: ' GET ', 'words-to-exclude': 'get' }, context)).toEqual([
    { message: "OAR103: GET request should not be used on the path '/f/get' because it contains 'get'.", path: ['paths', '/f/get', 'get'] },
  ]);
});
