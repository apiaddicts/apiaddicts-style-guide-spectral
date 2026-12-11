const { linterForRule } = require('../../helpers/utils');

const failExample = require('./OAR102/fail-example');
const okExample = require('./OAR102/ok-example');
const failExample31 = require('./OAR102/fail-example-31');
const okExample31 = require('./OAR102/ok-example-31');
const failExample320 = require('./OAR102/fail-example-320');
const okExample320 = require('./OAR102/ok-example-320');
const failParams = require('./OAR102/fail-params');
const okParams = require('./OAR102/ok-params');
const failVeryLarge = require('./OAR102/fail-very-large');
const okVeryLarge = require('./OAR102/ok-very-large');

const RULE = 'apiq:OAR102';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const notAllowed = (index, part, values = 'hello') => [
  ['servers', String(index), 'url'], `OAR102: The second part of the base path '${part}' is not allowed. Allowed values are: ${values}`,
];

test('apiq:OAR102 should find errors for incorrect second part of the path', async () => {
  expect(await findings(failExample)).toEqual(sorted([
    notAllowed(0, 'hola'),
    notAllowed(4, 'v1'),
    notAllowed(5, 'HELLO'),
    notAllowed(6, '{version}'),
  ]));
});

test('apiq:OAR102 should find no errors for correct second part of the path', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test('apiq:OAR102 should find errors in OpenAPI 3.1, never in path item or webhook servers', async () => {
  expect(await findings(failExample31)).toEqual([notAllowed(1, 'v2')]);
});

test('apiq:OAR102 should find no errors in OpenAPI 3.1', async () => {
  expect(await findings(okExample31)).toEqual([]);
});

test('apiq:OAR102 should find errors in OpenAPI 3.2, never in query or additional operation servers', async () => {
  expect(await findings(failExample320)).toEqual([notAllowed(1, 'v1')]);
});

test('apiq:OAR102 should find no errors in OpenAPI 3.2', async () => {
  expect(await findings(okExample320)).toEqual([]);
});

test.each([
  ['the shipped options', undefined, [notAllowed(0, 'v3'), notAllowed(1, 'v4'), notAllowed(3, 'V3')]],
  ['two allowed values', { 'second-part-values': 'v3, v4' }, [notAllowed(2, 'hello', 'v3, v4'), notAllowed(3, 'V3', 'v3, v4')]],
  ['a list', { 'second-part-values': ['v3'] }, [notAllowed(1, 'v4', 'v3'), notAllowed(2, 'hello', 'v3'), notAllowed(3, 'V3', 'v3')]],
  ['the Sonar default, which allows any value', { 'second-part-values': '-' }, []],
  ['any value among others', { 'second-part-values': 'v3,-' }, []],
  ['a blank list', { 'second-part-values': '' }, []],
  ['a list of another type', { 'second-part-values': 7 }, []],
])('apiq:OAR102 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(expected));
});

test('apiq:OAR102 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test.each([['3.0.3', 300], ['3.0.3', 3000], ['3.1.0', 300], ['3.1.0', 3000], ['3.2.0', 300], ['3.2.0', 3000]])('apiq:OAR102 on a generated %s document with %i paths', async (version, size) => {
  const expected = Array.from({ length: size / 50 }, (_v, i) => i).filter((i) => i % 7 === 3).map((i) => notAllowed(i, 'v6'));
  expect(expected.length).toBeGreaterThan(0);
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
