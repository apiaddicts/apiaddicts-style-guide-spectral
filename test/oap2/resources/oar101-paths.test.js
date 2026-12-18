const { linterForRule } = require('../../helpers/utils');

const failExample = require('./OAR101/fail-example');
const okExample = require('./OAR101/ok-example');
const failParams = require('./OAR101/fail-params');
const okParams = require('./OAR101/ok-params');
const failVeryLarge = require('./OAR101/fail-very-large');
const okVeryLarge = require('./OAR101/ok-very-large');

const RULE = 'apiq:OAR101';
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return (await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]);
};
const notAllowed = (part, values = 'hello') => [['basePath'], `OAR101: The first part of the base path '${part}' is not allowed. Allowed values are: ${values}`];

test('apiq:OAR101 should find errors', async () => {
  expect(await findings(failExample)).toEqual([notAllowed('comercio')]);
});

test('apiq:OAR101 should find no errors and never check the paths', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test.each([
  ['no base path', undefined, []],
  ['the root base path', '/', []],
  ['only the first part', '/hello', []],
  ['a base path without leading slash', 'hello/v1', []],
  ['a parent segment', '/comercio/../hello/v1', []],
  ['another case', '/HELLO/v1', [notAllowed('HELLO')]],
  ['a longer first part', '/hello2/v1', [notAllowed('hello2')]],
])('apiq:OAR101 base path: %s', async (_label, basePath, expected) => {
  const document = { ...okExample, basePath };
  if (basePath === undefined) delete document.basePath;
  expect(await findings(document)).toEqual(expected);
});

test.each([
  ['the shipped options', undefined, [notAllowed('api-seguros')]],
  ['two allowed values', { 'first-part-values': 'api-vida,api-seguros' }, []],
  ['another allowed value', { 'first-part-values': 'api-vida' }, [notAllowed('api-seguros', 'api-vida')]],
  ['the Sonar default, which allows any value', { 'first-part-values': '-' }, []],
  ['a blank list', { 'first-part-values': '' }, []],
])('apiq:OAR101 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(expected);
});

test('apiq:OAR101 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test.each([300, 3000])('apiq:OAR101 on a generated Swagger 2.0 document with %i paths', async (size) => {
  expect(await findings(failVeryLarge('2.0', size))).toEqual([notAllowed('stores')]);
  expect(await findings(okVeryLarge('2.0', size))).toEqual([]);
});
