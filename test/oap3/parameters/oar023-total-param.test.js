const { linterForRule } = require('../../helpers/utils');

const failExample = require('./OAR023/fail-example');
const okExample = require('./OAR023/ok-example');
const failExample31 = require('./OAR023/fail-example-31');
const okExample31 = require('./OAR023/ok-example-31');
const failExample320 = require('./OAR023/fail-example-320');
const okExample320 = require('./OAR023/ok-example-320');
const failParams = require('./OAR023/fail-params');
const okParams = require('./OAR023/ok-params');
const failVeryLarge = require('./OAR023/fail-very-large');
const okVeryLarge = require('./OAR023/ok-very-large');

const RULE = 'apiq:OAR023';
const MESSAGE = 'OAR023: $total must be defined as a query parameter in this operation.';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const onGet = (paths) => sorted(paths.map((path) => [['paths', path, 'get'], MESSAGE]));

const SHIPPED = ['/orders', '/orders/archive', '/examples', '/examples/{exampleId}/items', '/statuses', '/api/v1/orders'];

test('apiq:OAR023 should find errors', async () => {
  expect(await findings(failExample)).toEqual(onGet(['/orders', '/customers', '/shipping/rates']));
});

test('apiq:OAR023 should find no errors', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test('apiq:OAR023 should find errors in OpenAPI 3.1, also through a referenced path item', async () => {
  expect(await findings(failExample31)).toEqual(onGet(['/vehicles', '/drivers']));
});

test('apiq:OAR023 should find no errors in OpenAPI 3.1', async () => {
  expect(await findings(okExample31)).toEqual([]);
});

test('apiq:OAR023 should find errors in OpenAPI 3.2, only in the get operation', async () => {
  expect(await findings(failExample320)).toEqual(onGet(['/events']));
});

test('apiq:OAR023 should find no errors in OpenAPI 3.2', async () => {
  expect(await findings(okExample320)).toEqual([]);
});

test.each([
  ['the shipped options', undefined, SHIPPED],
  ['the Sonar defaults', { paths: '/examples', pathValidationStrategy: '/include' }, ['/examples', '/examples/{exampleId}/items']],
  ['an include strategy without slash in another case', { paths: '/examples', pathValidationStrategy: 'Include' }, ['/examples', '/examples/{exampleId}/items']],
  ['an included path, which also matches below it and inside other paths', { paths: '/orders', pathValidationStrategy: '/include' }, ['/orders', '/orders/archive', '/api/v1/orders']],
  ['paths separated by semicolons and new lines', { paths: '/orders;/examples\n/statuses', pathValidationStrategy: '/exclude' }, ['/status', '/health/live', '/me', '/reports/ping']],
  ['a blank path list', { paths: '' }, [...SHIPPED, '/status', '/health/live', '/me', '/reports/ping']],
  ['an unknown strategy', { pathValidationStrategy: '/unknown' }, SHIPPED],
])('apiq:OAR023 options: %s', async (_label, functionOptions, paths) => {
  expect(await findings(failParams, functionOptions)).toEqual(onGet(paths));
});

test('apiq:OAR023 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test.each([['3.0.3', 300], ['3.0.3', 3000], ['3.1.0', 300], ['3.1.0', 3000], ['3.2.0', 300], ['3.2.0', 3000]])('apiq:OAR023 on a generated %s document with %i paths', async (version, size) => {
  const indexes = Array.from({ length: size }, (_v, i) => i);
  const expected = onGet(indexes.filter((i) => i % 11 === 5 || i % 17 === 8).map((i) => `/warehouse/stock/s${i}`));
  expect(await findings(failVeryLarge(version, size))).toEqual(expected);
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
