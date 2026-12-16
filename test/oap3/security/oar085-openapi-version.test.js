const { linterForRule } = require('../../helpers/utils');

let linter;

const oar085fail = require('./OAR085/fail-example');
const oar085ok = require('./OAR085/ok-example');
const oar085ok304 = require('./OAR085/ok-304-example');
const oar085ok311 = require('./OAR085/ok-311-example');
const oar085ok320 = require('./OAR085/ok-320-example');
const oar085ok312 = require('./OAR085/ok-312-example');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR085');
  return linter;
});

test('apiq:OAR085 should find errors (OpenAPI 3.0, unsupported version)', () => {
  return linter.run(oar085fail).then((results) => {
    expect(results.length).toBe(1);
    expect(results[0].path.join('.')).toBe('openapi');
  });
});

test('apiq:OAR085 should find no errors (OpenAPI 3.0.0)', () => {
  return linter.run(oar085ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR085 should accept 3.0.4 by default', () => {
  return linter.run(oar085ok304).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR085 should accept 3.1.1 by default', () => {
  return linter.run(oar085ok311).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR085 should accept 3.2.0 by default', () => {
  return linter.run(oar085ok320).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR085 should accept 3.1.2 by default', () => {
  return linter.run(oar085ok312).then((results) => {
    expect(results.length).toBe(0);
  });
});

const DOCUMENTS = {
  '3.0.0': oar085ok,
  '3.0.4': oar085ok304,
  '3.1.1': oar085ok311,
  '3.1.2': oar085ok312,
  '3.2.0': oar085ok320,
  '3.5.0': oar085fail,
};
const linters = new Map();
const findings = async (version, validVersions) => {
  const key = JSON.stringify(validVersions);
  if (!linters.has(key)) linters.set(key, await linterForRule('apiq:OAR085', { functionOptions: { 'valid-versions': validVersions } }));
  return (await linters.get(key).run(DOCUMENTS[version])).map((r) => [r.path.join('.'), r.message]);
};
const notAllowed = (version, allowed) => [['openapi', `OAR085: The OpenAPI version '${version}' is not allowed. Allowed versions: ${allowed}.`]];
const DEFAULT_LIST = '2.0, 3.0.0, 3.0.1, 3.0.2, 3.0.3, 3.0.4, 3.1.0, 3.1.1, 3.1.2, 3.2.0';

test.each([
  ['an older list without 3.0.4, 3.1.1 and 3.1.2', '2.0,3.0.0,3.0.1,3.0.2,3.0.3,3.1.0,3.2.0', ['3.0.0', '3.2.0'], '2.0, 3.0.0, 3.0.1, 3.0.2, 3.0.3, 3.1.0, 3.2.0'],
  ['a single version', '3.1.0', [], '3.1.0'],
  ['versions surrounded by spaces', ' 3.0.4 , 3.1.1 ', ['3.0.4', '3.1.1'], '3.0.4, 3.1.1'],
  ['an array of versions', ['3.2.0', '3.1.2'], ['3.1.2', '3.2.0'], '3.2.0, 3.1.2'],
  ['a minor version, which does not match its patch versions', '3.0,3.1,3.2', [], '3.0, 3.1, 3.2'],
  ['a blank list, which keeps the default list', '', ['3.0.0', '3.0.4', '3.1.1', '3.1.2', '3.2.0'], DEFAULT_LIST],
])('apiq:OAR085 valid-versions: %s', async (_label, validVersions, allowedVersions, listed) => {
  const versions = Object.keys(DOCUMENTS);
  const results = await Promise.all(versions.map((version) => findings(version, validVersions)));
  expect(results).toEqual(versions.map((version) => (allowedVersions.includes(version) ? [] : notAllowed(version, listed))));
});
