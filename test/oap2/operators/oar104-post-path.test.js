const { linterForRule } = require('../../helpers/utils');

const failExample = require('./OAR104/fail-example');
const okExample = require('./OAR104/ok-example');
const failVeryLarge = require('./OAR104/fail-very-large');
const okVeryLarge = require('./OAR104/ok-very-large');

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

test('apiq:OAR104 reports the Swagger 2.0 POST operations whose path ends in a path parameter or in a word to exclude', async () => {
  expect(await findings(failExample)).toEqual(flaggedAs(DEFAULT_FAIL));
  expect(await findings(okExample)).toEqual([]);
});

test.each([
  ['the Sonar default', 'me,search', [...DEFAULT_FAIL, SEARCH]],
  ['a blank value, which keeps only the path parameters', '', PARAMETERS],
])('apiq:OAR104 words-to-exclude on Swagger 2.0: %s', async (_label, words, flagged) => {
  expect(await findings(failExample, { 'words-to-exclude': words })).toEqual(flaggedAs(flagged));
});

test.each([["2.0",300],["2.0",3000]])('apiq:OAR104 on a generated %s document with %i paths reports exactly the non-compliant operations', async (version, size) => {
  const expected = Array.from({ length: size }, (_v, i) => i).flatMap((i) => {
    if (i % 11 === 4) return [at(`/regions/r${i}/sites/me`, word('me'))];
    if (i % 17 === 9) return [at(`/regions/r${i}/sites/{siteId}`, parameter('{siteId}'))];
    return [];
  });
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
