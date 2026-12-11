const { linterForRule } = require('../../helpers/utils');

const failExample = require('./OAR102/fail-example');
const okExample = require('./OAR102/ok-example');
const failParams = require('./OAR102/fail-params');
const okParams = require('./OAR102/ok-params');
const failVeryLarge = require('./OAR102/fail-very-large');
const okVeryLarge = require('./OAR102/ok-very-large');

const RULE = 'apiq:OAR102';
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return (await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]);
};
const notAllowed = (part, values = 'hello') => [['basePath'], `OAR102: The second part of the base path '${part}' is not allowed. Allowed values are: ${values}`];

test('apiq:OAR102 should find errors', async () => {
  expect(await findings(failExample)).toEqual([notAllowed('balances')]);
});

test('apiq:OAR102 should find no errors and never check the paths', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test.each([
  ['no base path', undefined, []],
  ['only the first part', '/hola', []],
  ['a trailing slash', '/hola/hello/', []],
  ['a third part', '/hola/hello/extra', []],
  ['empty segments', '//hola//v1', [notAllowed('v1')]],
  ['another case', '/hola/Hello', [notAllowed('Hello')]],
])('apiq:OAR102 base path: %s', async (_label, basePath, expected) => {
  const document = { ...okExample, basePath };
  if (basePath === undefined) delete document.basePath;
  expect(await findings(document)).toEqual(expected);
});

test.each([
  ['the shipped options', undefined, [notAllowed('v3')]],
  ['two allowed values', { 'second-part-values': 'v2, v3' }, []],
  ['another allowed value', { 'second-part-values': 'v4' }, [notAllowed('v3', 'v4')]],
  ['the Sonar default, which allows any value', { 'second-part-values': '-' }, []],
  ['a blank list', { 'second-part-values': '' }, []],
])('apiq:OAR102 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(expected);
});

test('apiq:OAR102 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test.each([300, 3000])('apiq:OAR102 on a generated Swagger 2.0 document with %i paths', async (size) => {
  expect(await findings(failVeryLarge('2.0', size))).toEqual([notAllowed('v6')]);
  expect(await findings(okVeryLarge('2.0', size))).toEqual([]);
});
