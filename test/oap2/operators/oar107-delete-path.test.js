const { linterForRule } = require('../../helpers/utils');

const failExample = require('./OAR107/fail-example');
const okExample = require('./OAR107/ok-example');
const failVeryLarge = require('./OAR107/fail-very-large');
const okVeryLarge = require('./OAR107/ok-very-large');

const RULE = 'apiq:OAR107';
const M = 'delete';
const at = (key, segment, where = ['paths', key, M]) => [where, `OAR107: DELETE request should not be used on the path '${key}' because it contains '${segment}'.`];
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

test('apiq:OAR107 reports the Swagger 2.0 DELETE operations whose path uses a word to exclude', async () => {
  expect(await findings(failExample)).toEqual(flaggedAs(DEFAULT_FAIL));
  expect(await findings(okExample)).toEqual([]);
});

test.each([
  ['one word', 'get', GET_ONLY],
  ['padded words in another case', ' GET , Delete ', DEFAULT_FAIL],
  ['a list', ['find'], [['/work-orders/find', 'find']]],
  ['a blank value', '', []],
])('apiq:OAR107 words-to-exclude on Swagger 2.0: %s', async (_label, words, flagged) => {
  expect(await findings(failExample, { 'words-to-exclude': words })).toEqual(flaggedAs(flagged));
});

test.each([["2.0",300],["2.0",3000]])('apiq:OAR107 on a generated %s document with %i paths reports exactly the non-compliant operations', async (version, size) => {
  const expected = Array.from({ length: size }, (_v, i) => i).flatMap((i) => {
    if (i % 11 === 4) return [at(`/regions/r${i}/get`, 'get')];
    if (i % 17 === 9) return [at(`/regions/r${i}/sites/{Delete}`, '{Delete}')];
    return [];
  });
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
