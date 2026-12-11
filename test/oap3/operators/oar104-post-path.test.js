const { Document } = require('@stoplight/spectral-core');
const Parsers = require('@stoplight/spectral-parsers');
const { linterForRule } = require('../../helpers/utils'); 

let linter;

const oar104fail = require('./OAR104/fail-post-path'); 
const oar104ok = require('./OAR104/ok-post-path'); 

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR104');
  return linter;
});

test('apiq:OAR104 should find errors', () => {
  return linter.run(oar104fail).then((results) => {
    expect(results.length).toBeGreaterThanOrEqual(1);
  });
});

test('apiq:OAR104 should find no errors', () => {
  return linter.run(oar104ok).then((results) => {
    expect(results.length).toBe(0); 
  });
});

const failExample = require('./OAR104/fail-example');
const okExample = require('./OAR104/ok-example');
const failExample31 = require('./OAR104/fail-example-31');
const okExample31 = require('./OAR104/ok-example-31');
const failExample320 = require('./OAR104/fail-example-320');
const okExample320 = require('./OAR104/ok-example-320');
const failVeryLarge = require('./OAR104/fail-very-large');
const okVeryLarge = require('./OAR104/ok-very-large');
const verbPathWords = require('../../../functions/apq-verb-path-words');

const RULE = 'apiq:OAR104';
const at = (key, reason, where = ['paths', key, 'post']) => [where, `OAR104: POST request should not be used on the path '${key}' because it ends in ${reason}.`];
const word = (segment) => `'${segment}'`;
const parameter = (segment) => `the path parameter '${segment}'`;
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const flaggedAs = (entries) => sorted(entries.map(([key, reason]) => at(key, reason)));
const asDocument = (value, name) => new Document(JSON.stringify(value, null, 2), Parsers.Json, name);

const PARAMETERS = [
  ['/technicians/{technicianId}', parameter('{technicianId}')],
  ['/files/{fileName}.{extension}', parameter('{fileName}.{extension}')],
  ['/{tenantId}', parameter('{tenantId}')],
];
const DEFAULT_FAIL = [
  ...PARAMETERS,
  ['/technicians/me', word('me')],
  ['/technicians/ME', word('ME')],
  ['/technicians/me/', word('me')],
  ['/me', word('me')],
];
const SEARCH = ['/technicians/search', word('search')];

test('apiq:OAR104 reports each POST operation whose path ends in a path parameter or in a word to exclude', async () => {
  expect(await findings(failExample)).toEqual(flaggedAs(DEFAULT_FAIL));
});

test('apiq:OAR104 accepts a word or a path parameter before the last segment, look-alike endings, other methods and extension keys', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test.each([
  ['the Sonar default', 'me,search', [...DEFAULT_FAIL, SEARCH]],
  ['padded words in another case', ' ME , Search ', [...DEFAULT_FAIL, SEARCH]],
  ['other words', 'get,home', [...PARAMETERS, ['/technicians/get', word('get')], ['/technicians/home', word('home')]]],
  ['a list', ['search'], [...PARAMETERS, SEARCH]],
  ['a blank value, which keeps only the path parameters', '', PARAMETERS],
  ['a value of another type', 7, PARAMETERS],
])('apiq:OAR104 words-to-exclude: %s', async (_label, words, flagged) => {
  expect(await findings(failExample, { 'words-to-exclude': words })).toEqual(flaggedAs(flagged));
});

test('apiq:OAR104 accepts ending as text and checks every segment without it', async () => {
  expect(await findings(failExample, { ending: 'true' })).toEqual(flaggedAs(DEFAULT_FAIL));
  const contains = (key, segment) => [['paths', key, 'post'], `OAR104: POST request should not be used on the path '${key}' because it contains '${segment}'.`];
  expect(await findings(failExample, { ending: false })).toEqual(sorted([
    contains('/technicians/me', 'me'),
    contains('/technicians/ME', 'ME'),
    contains('/technicians/me/', 'me'),
    contains('/me', 'me'),
    contains('/technicians/me/schedules', 'me'),
  ]));
});

test('apiq:OAR104 on OpenAPI 3.1 reports a path item reached through components.pathItems on its definition and skips webhooks and callbacks', async () => {
  expect(await findings(asDocument(failExample31, 'fail-example-31.json'))).toEqual(sorted([
    at('/visits/{visitId}', parameter('{visitId}'), ['components', 'pathItems', 'VisitItem', 'post']),
    at('/visits/me', word('me')),
  ]));
  expect(await findings(asDocument(okExample31, 'ok-example-31.json'))).toEqual([]);
});

test('apiq:OAR104 on OpenAPI 3.2 checks only the POST operations, never query or additionalOperations', async () => {
  expect(await findings(failExample320)).toEqual(flaggedAs([['/parcels/{parcelId}', parameter('{parcelId}')], ['/couriers/Me', word('Me')]]));
  expect(await findings(okExample320)).toEqual([]);
});

test.each([["3.0.3",300],["3.0.3",3000],["3.1.0",300],["3.2.0",300],["3.2.0",3000]])('apiq:OAR104 on a generated %s document with %i paths reports exactly the non-compliant operations', async (version, size) => {
  const expected = Array.from({ length: size }, (_v, i) => i).flatMap((i) => {
    if (i % 11 === 4) return [at(`/regions/r${i}/sites/me`, word('me'))];
    if (i % 17 === 9) return [at(`/regions/r${i}/sites/{siteId}`, parameter('{siteId}'))];
    return [];
  });
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});

test('apq-verb-path-words with ending reports a path parameter even without words and skips a path without segments', () => {
  const context = { rule: { name: RULE }, path: ['paths'] };
  const paths = { '/': { post: {} }, '//': { post: {} }, '/teams/{teamId}': { post: {} }, '/teams/me': { post: {} } };
  expect(verbPathWords(paths, { method: 'post', ending: true }, context)).toEqual([
    { message: "OAR104: POST request should not be used on the path '/teams/{teamId}' because it ends in the path parameter '{teamId}'.", path: ['paths', '/teams/{teamId}', 'post'] },
  ]);
});
