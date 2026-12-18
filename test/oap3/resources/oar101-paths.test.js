const { linterForRule } = require('../../helpers/utils');

const failExample = require('./OAR101/fail-example');
const okExample = require('./OAR101/ok-example');
const failExample31 = require('./OAR101/fail-example-31');
const okExample31 = require('./OAR101/ok-example-31');
const failExample320 = require('./OAR101/fail-example-320');
const okExample320 = require('./OAR101/ok-example-320');
const failParams = require('./OAR101/fail-params');
const okParams = require('./OAR101/ok-params');
const failVeryLarge = require('./OAR101/fail-very-large');
const okVeryLarge = require('./OAR101/ok-very-large');

const RULE = 'apiq:OAR101';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const notAllowed = (index, part, values = 'hello') => [
  ['servers', String(index), 'url'], `OAR101: The first part of the base path '${part}' is not allowed. Allowed values are: ${values}`,
];

test('apiq:OAR101 should find errors for incorrect server URL format', async () => {
  expect(await findings(failExample)).toEqual(sorted([
    notAllowed(0, 'entregas'),
    notAllowed(4, 'entregas'),
    notAllowed(6, 'Hello'),
    notAllowed(8, '{area}'),
    notAllowed(9, 'hello-world'),
    notAllowed(11, 'domain.com'),
  ]));
});

test('apiq:OAR101 should find no errors for correct server URL format', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test('apiq:OAR101 should find errors in OpenAPI 3.1, never in path item or webhook servers', async () => {
  expect(await findings(failExample31)).toEqual([notAllowed(1, 'payouts')]);
});

test('apiq:OAR101 should find no errors in OpenAPI 3.1', async () => {
  expect(await findings(okExample31)).toEqual([]);
});

test('apiq:OAR101 should find errors in OpenAPI 3.2, never in query or additional operation servers', async () => {
  expect(await findings(failExample320)).toEqual([notAllowed(1, 'refunds')]);
});

test('apiq:OAR101 should find no errors in OpenAPI 3.2', async () => {
  expect(await findings(okExample320)).toEqual([]);
});

test.each([
  ['the shipped options', undefined, [notAllowed(0, 'api-seguros'), notAllowed(1, 'api-vida'), notAllowed(3, 'Api-Seguros')]],
  ['two allowed values', { 'first-part-values': 'api-seguros, api-vida' }, [
    notAllowed(2, 'hello', 'api-seguros, api-vida'), notAllowed(3, 'Api-Seguros', 'api-seguros, api-vida'),
  ]],
  ['a padded value in a list', { 'first-part-values': [' api-seguros ', 4] }, [
    notAllowed(1, 'api-vida', 'api-seguros'), notAllowed(2, 'hello', 'api-seguros'), notAllowed(3, 'Api-Seguros', 'api-seguros'),
  ]],
  ['a repeated value', { 'first-part-values': 'api-seguros,,api-seguros' }, [
    notAllowed(1, 'api-vida', 'api-seguros'), notAllowed(2, 'hello', 'api-seguros'), notAllowed(3, 'Api-Seguros', 'api-seguros'),
  ]],
  ['the Sonar default, which allows any value', { 'first-part-values': '-' }, []],
  ['any value among others', { 'first-part-values': 'hello, -' }, []],
  ['a blank list', { 'first-part-values': ' ' }, []],
  ['a list of another type', { 'first-part-values': 7 }, []],
])('apiq:OAR101 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(expected));
});

test('apiq:OAR101 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test.each([['3.0.3', 300], ['3.0.3', 3000], ['3.1.0', 300], ['3.1.0', 3000], ['3.2.0', 300], ['3.2.0', 3000]])('apiq:OAR101 on a generated %s document with %i paths', async (version, size) => {
  const expected = Array.from({ length: size / 50 }, (_v, i) => i).filter((i) => i % 7 === 3).map((i) => notAllowed(i, 'stores'));
  expect(expected.length).toBeGreaterThan(0);
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
