const { linterForRule } = require('../../helpers/utils');

let linter;

const oar019fail = require('./OAR019/fail-example');
const oar019ok   = require('./OAR019/ok-example');
const failParams = require('./OAR019/fail-params');
const okParams = require('./OAR019/ok-params');
const failParams31 = require('./OAR019/fail-params-31');
const okParams31 = require('./OAR019/ok-params-31');
const failParams320 = require('./OAR019/fail-params-320');
const okParams320 = require('./OAR019/ok-params-320');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR019');
  return linter;
});

test('apiq:OAR019 should find errors', () => {
  return linter.run(oar019fail).then((results) => {
    expect(results.length).toBeGreaterThanOrEqual(1);
  });
});

test('apiq:OAR019 should find no errors', () => {
  return linter.run(oar019ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

const RULE = 'apiq:OAR019';
const message = (name) => `OAR019: ${name} must be defined as a query parameter in this operation.`;
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions === undefined ? null : Object.entries(functionOptions));
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const onGet = (paths, name = '$select') => sorted(paths.map((path) => [['paths', path, 'get'], message(name)]));

const EXCLUDED_BY_DEFAULT = ['/status', '/health/live', '/me', '/reports/ping'];
const SELECT = ['/products', '/products/archive', '/examples', '/examples/{exampleId}/items', '/statuses', '/brands', '/warehouses', '/api/v1/products'];
const FIELDS = ['/products', '/products/archive', '/examples', '/examples/{exampleId}/items', '/statuses', '/categories', '/warehouses', '/api/v1/products'];
const EXAMPLES = ['/examples', '/examples/{exampleId}/items'];

test.each([
  ['the shipped options', undefined, onGet(SELECT)],
  ['the Sonar defaults', { parameterName: '$select', paths: '/me,/health,/ping,/status', pathValidationStrategy: '/exclude' }, onGet(SELECT)],
  ['another parameter name', { parameterName: '$fields' }, onGet(FIELDS, '$fields')],
  ['the legacy parameter-name option', { parameterName: undefined, 'parameter-name': '$fields' }, onGet(FIELDS, '$fields')],
  ['an included path', { paths: '/examples', pathValidationStrategy: '/include' }, onGet(EXAMPLES)],
  ['an include strategy without slash in another case', { paths: '/examples', pathValidationStrategy: 'Include' }, onGet(EXAMPLES)],
  ['an included path, which also matches below it and inside other paths', { paths: '/products', pathValidationStrategy: '/include' }, onGet(['/products', '/products/archive', '/api/v1/products'])],
  ['another parameter name on the included paths', { parameterName: '$fields', paths: '/examples,/categories', pathValidationStrategy: '/include' }, onGet([...EXAMPLES, '/categories'], '$fields')],
  ['paths separated by semicolons and new lines', { paths: '/products;/examples\n/statuses', pathValidationStrategy: '/exclude' }, onGet([...EXCLUDED_BY_DEFAULT, '/brands', '/warehouses'])],
  ['a blank path list', { paths: '' }, onGet([...SELECT, ...EXCLUDED_BY_DEFAULT])],
  ['a blank path list with the include strategy', { paths: '', pathValidationStrategy: '/include' }, []],
  ['an unknown strategy', { pathValidationStrategy: '/unknown' }, onGet(SELECT)],
  ['a blank parameter name', { parameterName: '' }, [[['paths'], 'OAR019: "parameterName" functionOption is required.']]],
])('apiq:OAR019 options in OpenAPI 3.0: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(expected);
});

test.each([
  ['3.1', failParams31, ['/catalogs']],
  ['3.2', failParams320, []],
])('apiq:OAR019 options in OpenAPI %s', async (_version, document, extra) => {
  expect(await findings(document)).toEqual(onGet([...SELECT, ...extra]));
  expect(await findings(document, { parameterName: '$fields' })).toEqual(onGet([...FIELDS, ...extra], '$fields'));
  expect(await findings(document, { paths: '/examples', pathValidationStrategy: '/include' })).toEqual(onGet(EXAMPLES));
  expect(await findings(document, { paths: '/catalogs,/products', pathValidationStrategy: '/exclude' }))
    .toEqual(onGet([...SELECT.filter((path) => !path.includes('/products')), ...EXCLUDED_BY_DEFAULT]));
});

test.each([
  ['3.0', okParams],
  ['3.1', okParams31],
  ['3.2', okParams320],
])('apiq:OAR019 ok params document in OpenAPI %s is compliant with every option set', async (_version, document) => {
  const optionSets = [
    undefined,
    { parameterName: '$fields' },
    { paths: '', pathValidationStrategy: '/exclude' },
    { parameterName: '$fields', paths: '/examples', pathValidationStrategy: '/include' },
  ];
  const results = await Promise.all(optionSets.map((functionOptions) => findings(document, functionOptions)));
  expect(results).toEqual(optionSets.map(() => []));
});
