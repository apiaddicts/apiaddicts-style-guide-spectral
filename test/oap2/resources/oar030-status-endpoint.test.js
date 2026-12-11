const { linterForRule } = require('../../helpers/utils');

const okExample = require('./OAR030/ok-example');
const failExample = require('./OAR030/fail-example');
const failMissingMethod = require('./OAR030/fail-missing-method');

const failVeryLarge = require('./OAR030/fail-very-large');
const okVeryLarge = require('./OAR030/ok-very-large');
const RULE = 'apiq:OAR030';
const notDeclared = (endpoint) => [['paths'], `OAR030: The status endpoint '${endpoint}' must be declared.`];
const noMethod = (endpoint, method) => [['paths', endpoint], `OAR030: The status endpoint '${endpoint}' must support the '${method}' method.`];

let linter;
const linters = new Map();
const withOptions = async (functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, { functionOptions }));
  return linters.get(key);
};
const findings = async (document, functionOptions) => {
  const custom = functionOptions === undefined ? linter : await withOptions(functionOptions);
  return (await custom.run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]);
};

beforeAll(async () => {
  linter = await linterForRule(RULE);
});

test('apiq:OAR030 finds no errors when GET /status is declared', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test('apiq:OAR030 reports a missing /status, whatever the basePath and the similar paths', async () => {
  expect(await findings(failExample)).toEqual([notDeclared('/status')]);
});

test('apiq:OAR030 reports /status without GET and ignores x- keys', async () => {
  expect(await findings(failMissingMethod)).toEqual([noMethod('/status', 'GET')]);
});

test.each([
  [{ method: 'head' }, []],
  [{ method: 'HEAD' }, []],
  [{ method: 'put' }, [noMethod('/status', 'PUT')]],
  [{ 'status-endpoint': '/health' }, []],
  [{ 'status-endpoint': '/health', method: 'patch' }, []],
  [{ 'status-endpoint': '/health', method: 'head' }, [noMethod('/health', 'HEAD')]],
  [{ 'status-endpoint': '/ping', method: 'options' }, []],
  [{ 'status-endpoint': '/ping', method: 'trace' }, [noMethod('/ping', 'TRACE')]],
  [{ 'status-endpoint': '/ping' }, [noMethod('/ping', 'GET')]],
  [{ 'status-endpoint': '/payments/v3/status' }, [notDeclared('/payments/v3/status')]],
  [{ 'status-endpoint': '', method: '' }, []],
  [{ 'status-endpoint': null, method: null }, []],
])('apiq:OAR030 options %j on Swagger 2.0', async (functionOptions, expected) => {
  expect(await findings(okExample, functionOptions)).toEqual(expected);
});

test.each([
  [{ 'status-endpoint': '/status/live' }, []],
  [{ 'status-endpoint': '/STATUS' }, []],
  [{ 'status-endpoint': '/v1/status' }, []],
  [{ 'status-endpoint': '/v1/status', method: 'delete' }, [noMethod('/v1/status', 'DELETE')]],
])('apiq:OAR030 options %j on the Swagger 2.0 fail document', async (functionOptions, expected) => {
  expect(await findings(failExample, functionOptions)).toEqual(expected);
});

test.each([
  [{ method: 'put' }, []],
  [{ method: 'x-get' }, [noMethod('/status', 'X-GET')]],
])('apiq:OAR030 options %j on the Swagger 2.0 document without GET', async (functionOptions, expected) => {
  expect(await findings(failMissingMethod, functionOptions)).toEqual(expected);
});

test.each([["2.0",300],["2.0",3000]])('apiq:OAR030 on a generated %s document with %i look-alike status paths', async (version, size) => {
  expect(await findings(failVeryLarge(version, size))).toEqual([notDeclared('/status')]);
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
  expect(await findings(okVeryLarge(version, size), { method: 'post' })).toEqual([noMethod('/status', 'POST')]);
});
