const { linterForRule } = require('../../helpers/utils');

let linter;

const oar085fail = require('./OAR085/fail-example');
const oar085ok = require('./OAR085/ok-example');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR085');
  return linter;
});

test('apiq:OAR085 should find errors (Swagger 2.0, unsupported version)', () => {
  return linter.run(oar085fail).then((results) => {
    expect(results.length).toBe(1);
    expect(results[0].path.join('.')).toBe('swagger');
  });
});

test('apiq:OAR085 should find no errors (Swagger 2.0, supported version)', () => {
  return linter.run(oar085ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

const linters = new Map();
const findings = async (document, validVersions) => {
  const key = JSON.stringify(validVersions);
  if (!linters.has(key)) linters.set(key, await linterForRule('apiq:OAR085', { functionOptions: { 'valid-versions': validVersions } }));
  return (await linters.get(key).run(document)).map((r) => [r.path.join('.'), r.message]);
};
const notAllowed = (version, allowed) => [['swagger', `OAR085: The OpenAPI version '${version}' is not allowed. Allowed versions: ${allowed}.`]];

test.each([
  ['a list without 2.0', '3.0.3,3.1.0', false, '3.0.3, 3.1.0'],
  ['only 2.0', '2.0', true, '2.0'],
  ['2.0 surrounded by spaces in an array', [' 2.0 ', '3.2.0'], true, '2.0, 3.2.0'],
  ['a blank list, which keeps the default list', '', true, '2.0, 3.0.0, 3.0.1, 3.0.2, 3.0.3, 3.0.4, 3.1.0, 3.1.1, 3.1.2, 3.2.0'],
])('apiq:OAR085 valid-versions in Swagger 2.0: %s', async (_label, validVersions, allows20, listed) => {
  expect(await findings(oar085ok, validVersions)).toEqual(allows20 ? [] : notAllowed('2.0', listed));
  expect(await findings(oar085fail, validVersions)).toEqual(notAllowed('2.5', listed));
});
