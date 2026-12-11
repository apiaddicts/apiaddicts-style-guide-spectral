const { linterForRule } = require('../../helpers/utils');

const basePathParts = require('../../../functions/apq-base-path-parts');

const failExample = require('./OAR098/fail-example');
const okExample = require('./OAR098/ok-example');
const failExample31 = require('./OAR098/fail-example-31');
const okExample31 = require('./OAR098/ok-example-31');
const failExample320 = require('./OAR098/fail-example-320');
const okExample320 = require('./OAR098/ok-example-320');
const failParams = require('./OAR098/fail-params');
const okParams = require('./OAR098/ok-params');
const failVeryLarge = require('./OAR098/fail-very-large');
const okVeryLarge = require('./OAR098/ok-very-large');

const RULE = 'apiq:OAR098';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const tooLong = (index, max = 2) => [['servers', String(index), 'url'], `OAR098: The base path must not have more than ${max} ${max === 1 ? 'part' : 'parts'}.`];

test('apiq:OAR098 should find errors', async () => {
  expect(await findings(failExample)).toEqual(sorted([0, 3, 4, 6, 10, 11, 15].map((index) => tooLong(index))));
});

test('apiq:OAR098 should find no errors', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test('apiq:OAR098 should find errors in OpenAPI 3.1, never in path item or webhook servers', async () => {
  expect(await findings(failExample31)).toEqual([tooLong(1)]);
});

test('apiq:OAR098 should find no errors in OpenAPI 3.1', async () => {
  expect(await findings(okExample31)).toEqual([]);
});

test('apiq:OAR098 should find errors in OpenAPI 3.2, never in query or additional operation servers', async () => {
  expect(await findings(failExample320)).toEqual([tooLong(1)]);
});

test('apiq:OAR098 should find no errors in OpenAPI 3.2', async () => {
  expect(await findings(okExample320)).toEqual([]);
});

test.each([
  ['the shipped options', undefined, [tooLong(3), tooLong(4)]],
  ['a larger maximum', { 'long-base-path': 3 }, [tooLong(4, 3)]],
  ['a maximum of one part as text', { 'long-base-path': '1' }, [tooLong(2, 1), tooLong(3, 1), tooLong(4, 1)]],
  ['a maximum of zero parts', { 'long-base-path': 0 }, [tooLong(1, 0), tooLong(2, 0), tooLong(3, 0), tooLong(4, 0)]],
  ['a padded maximum', { 'long-base-path': ' 4 ' }, []],
  ['a blank maximum', { 'long-base-path': '' }, [tooLong(3), tooLong(4)]],
  ['a maximum that is not a number', { 'long-base-path': 'three' }, [tooLong(3), tooLong(4)]],
  ['a negative maximum', { 'long-base-path': -1 }, [tooLong(3), tooLong(4)]],
  ['a decimal maximum', { 'long-base-path': 2.5 }, [tooLong(3), tooLong(4)]],
])('apiq:OAR098 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(expected));
});

test('apiq:OAR098 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test('apq-base-path-parts runs only the checks of the options it receives and skips what is not a server url', () => {
  const context = { path: [], rule: { name: 'apiq:OAR098' } };
  const document = { openapi: '3.0.3', servers: [null, { url: 7 }, { url: '/a/b/c' }] };
  expect(basePathParts(document, undefined, context)).toEqual([]);
  expect(basePathParts(document, { 'first-part-values': '-', 'second-part-values': '' }, context)).toEqual([]);
  expect(basePathParts({ openapi: '3.0.3', servers: {} }, { 'long-base-path': 2 }, context)).toEqual([]);
  expect(basePathParts({ info: {} }, { 'long-base-path': 2 }, context)).toEqual([]);
  expect(basePathParts(undefined, { 'long-base-path': 2 }, context)).toEqual([]);
  expect(basePathParts(document, { 'long-base-path': 2 }, context)).toEqual([
    { message: 'OAR098: The base path must not have more than 2 parts.', path: ['servers', 2, 'url'] },
  ]);
  expect(basePathParts(document, { 'long-base-path': true }, context)).toEqual([
    { message: 'OAR098: The base path must not have more than 2 parts.', path: ['servers', 2, 'url'] },
  ]);
});

test.each([['3.0.3', 300], ['3.0.3', 3000], ['3.1.0', 300], ['3.1.0', 3000], ['3.2.0', 300], ['3.2.0', 3000]])('apiq:OAR098 on a generated %s document with %i paths', async (version, size) => {
  const expected = Array.from({ length: size / 50 }, (_v, i) => i).filter((i) => i % 7 === 3).map((i) => tooLong(i));
  expect(expected.length).toBeGreaterThan(0);
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
