const { linterForRule } = require('../../helpers/utils');

let linter;

const oar037fail = require('./OAR037/fail-string-format');
const oar037ok = require('./OAR037/ok-string-format');
const oar037arrayType31 = require('./OAR037/fail-array-type-31');
const oar037insideExamples = require('./OAR037/ok-inside-example-values');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR037');
  return linter;
});

test('apiq:OAR037 should find errors', () => {
  return linter.run(oar037fail).then((results) => {
    expect(results.length).toBe(3);
  });
});

test('apiq:OAR037 should find no errors', () => {
  return linter.run(oar037ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR037 should apply to 3.1 array-form string type', () => {
  return linter.run(oar037arrayType31).then((results) => {
    expect(results.length).toBe(1);
    expect(results[0].path.join('.')).toContain('id');
  });
});

test('apiq:OAR037 should not treat a type inside an example, default or enum value as a schema', () => {
  return linter.run(oar037insideExamples).then((results) => {
    expect(results.length).toBe(0);
  });
});

test('apiq:OAR037 should list the default formats in its message', () => {
  return linter.run(oar037fail).then((results) => {
    expect(results[0].message).toBe('OAR037: String schemas must specify a valid format (date, date-time, password, byte, binary, email, uuid, uri, hostname, ipv4, ipv6, HEX, HEX(16), json, xml, base64), or a valid pattern when no format is defined.');
  });
});

test('apiq:OAR037 should only accept the formats configured in formats-allowed', async () => {
  const custom = await linterForRule('apiq:OAR037', { functionOptions: { 'formats-allowed': 'uuid, email' } });
  const results = await custom.run(oar037ok);
  expect(results.length).toBe(1);
  expect(results[0].path.join('.')).toContain('date');
  expect(results[0].message).toBe('OAR037: String schemas must specify a valid format (uuid, email), or a valid pattern when no format is defined.');
});

test('apiq:OAR037 should compare the configured formats case-insensitively', async () => {
  const custom = await linterForRule('apiq:OAR037', { functionOptions: { 'formats-allowed': 'DATE,DD/MM/YYYY' } });
  const results = await custom.run(oar037fail);
  expect(results.length).toBe(2);
  expect(results.some((result) => result.path.join('.').includes('date'))).toBe(false);
});

test('apiq:OAR037 should fall back to the default formats when formats-allowed is blank', async () => {
  const custom = await linterForRule('apiq:OAR037', { functionOptions: { 'formats-allowed': ' , ' } });
  expect((await custom.run(oar037ok)).length).toBe(0);
  expect((await custom.run(oar037fail)).length).toBe(3);
});