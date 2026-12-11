const { linterForRule } = require('../../helpers/utils');

const failExample = require('./OAR098/fail-example');
const okExample = require('./OAR098/ok-example');
const failParams = require('./OAR098/fail-params');
const okParams = require('./OAR098/ok-params');
const failVeryLarge = require('./OAR098/fail-very-large');
const okVeryLarge = require('./OAR098/ok-very-large');

const RULE = 'apiq:OAR098';
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return (await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]);
};
const tooLong = (max = 2) => [['basePath'], `OAR098: The base path must not have more than ${max} ${max === 1 ? 'part' : 'parts'}.`];

test('apiq:OAR098 should find errors', async () => {
  expect(await findings(failExample)).toEqual([tooLong()]);
});

test('apiq:OAR098 should find no errors', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test.each([
  ['no base path', undefined, []],
  ['a base path of another type', 3, []],
  ['the root base path', '/', []],
  ['a trailing slash', '/api-seguros/v1/', []],
  ['empty segments', '//api-seguros//v1//', []],
  ['a parent segment', '/api-seguros/v1/../v2', []],
  ['a base path without leading slash', 'api-seguros/v1/vida', [tooLong()]],
  ['four parts', '/corporate/api-seguros/v1/vida', [tooLong()]],
])('apiq:OAR098 base path: %s', async (_label, basePath, expected) => {
  const document = { ...okExample, basePath };
  if (basePath === undefined) delete document.basePath;
  expect(await findings(document)).toEqual(expected);
});

test.each([
  ['the shipped options', undefined, [tooLong()]],
  ['a larger maximum', { 'long-base-path': 3 }, []],
  ['a maximum of one part as text', { 'long-base-path': '1' }, [tooLong(1)]],
  ['a blank maximum', { 'long-base-path': '' }, [tooLong()]],
  ['a maximum that is not a number', { 'long-base-path': 'two' }, [tooLong()]],
])('apiq:OAR098 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(expected);
});

test('apiq:OAR098 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test.each([300, 3000])('apiq:OAR098 on a generated Swagger 2.0 document with %i paths', async (size) => {
  expect(await findings(failVeryLarge('2.0', size))).toEqual([tooLong()]);
  expect(await findings(okVeryLarge('2.0', size))).toEqual([]);
});
