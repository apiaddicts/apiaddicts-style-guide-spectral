const { linterForRule } = require('../../helpers/utils');

const failExample = require('./OAR090/fail-example');
const okExample = require('./OAR090/ok-example');
const failRefs = require('./OAR090/fail-refs');
const okRefs = require('./OAR090/ok-refs');
const failVeryLarge = require('./OAR090/fail-very-large');
const okVeryLarge = require('./OAR090/ok-very-large');

const RULE = 'apiq:OAR090';
const at = (path, ref, suffix = 'Response') => [
  [...(Array.isArray(path) ? path : path.split(' ')), '$ref'],
  `OAR090: The response $ref '${ref}' must end with the suffix '${suffix}'.`,
];
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const clone = (value) => JSON.parse(JSON.stringify(value));

let linter;
const linters = new Map();
const withOptions = async (functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, { functionOptions }));
  return linters.get(key);
};
const findings = async (document, functionOptions) => {
  const custom = functionOptions === undefined ? linter : await withOptions(functionOptions);
  return sorted((await custom.run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};

const CHECKED_IN_FAIL_EXAMPLE = [
  ['paths /cars get responses 200', '#/responses/CarList'],
  ['paths /cars get responses default', '#/responses/ErrorResponse'],
  ['paths /cars post responses 201 schema', '#/definitions/Car'],
  ['paths /cars post responses 400 schema', '#/definitions/ValidationErrorResponse'],
  ['paths /cars post responses 409', 'common.yaml#/responses/Conflict'],
  ['paths /cars/{carId} get responses 200 schema', 'definitions.yaml#/CarDetail'],
  ['paths /cars/{carId} put responses 200', './responses/carUpdated.yaml'],
  ['paths /cars/{carId} patch responses 200', '#/responses/CarResponse'],
  ['paths /cars/{carId} delete responses 204', '#/responses/NoContent'],
  ['paths /cars/{carId} head responses 200', '#/responses/HeadResponse'],
  ['paths /cars/{carId} options responses 200', '#/responses/optionsresponse'],
  ['paths /bookings get responses 404', '#/responses/NotFoundResponse'],
  ['responses NotFoundResponse schema', '#/definitions/Error'],
  ['responses GoneAlias', '#/responses/NotFoundResponse'],
  ['responses Expired', '#/responses/GoneNotice'],
];
const expectedFor = (suffix) => sorted(CHECKED_IN_FAIL_EXAMPLE
  .filter(([, ref]) => !ref.endsWith(suffix))
  .map(([path, ref]) => at(path, ref, suffix)));

beforeAll(async () => {
  linter = await linterForRule(RULE);
  return linter;
});

describe('apiq:OAR090 - Swagger 2.0', () => {
  test('flags response and response schema $refs of every verb and default, literal external $refs and root responses, as warnings', async () => {
    const results = (await linter.run(failExample)).filter((r) => r.code === RULE);
    expect(results.every((r) => r.severity === 1)).toBe(true);
    expect(await findings(failExample)).toEqual(expectedFor('Response'));
  });

  test('ignores inline responses, items and allOf schemas, parameter and body schema $refs, trace, x- keys and schema properties named schema or responses', async () => {
    expect(await findings(okExample)).toEqual([]);
  });

  test('follows path item, responses, response and schema $refs, reporting each $ref once where it is written', async () => {
    expect(await findings(failRefs)).toEqual(sorted([
      at('x-path-templates Vehicles get responses 200', '#/responses/VehicleList'),
      at(['x-path-templates', 'Reports v2', 'get', 'responses', '200', 'schema'], '#/definitions/ReportFile'),
      at('x-path-templates /files/{fileId} get responses 200', '#/responses/FileContent'),
      at('x-response-sets bulk 200', '#/responses/BulkResult'),
      at('paths /vehicles/bulk post responses 200', '#/responses/loop'),
      at('responses loop', '#/responses/loop'),
      at('paths /vehicles/bulk put responses 200', '#/responses/missing'),
      at('responses ChainStartResponse', '#/responses/ChainMiddle'),
      at('responses ChainMiddle schema', '#/definitions/PurgeSummary'),
      at('definitions PurgeResponse', '#/definitions/PurgeSummary'),
    ]));
  });

  test('ignores circular, dangling and external path items, responses and schemas, and unreferenced templates and definitions', async () => {
    expect(await findings(okRefs)).toEqual([]);
  });

  test('the suffix is compared literally and case-sensitively with the end of the whole $ref', async () => {
    const document = clone(okExample);
    document.paths['/cars/{carId}'].get.responses = {
      200: { description: 'Car', schema: { $ref: '#/definitions/carresponse' } },
      201: { $ref: '#/responses/CarResponse ' },
      202: { $ref: '#/responses/CarResponses' },
      203: { description: 'Car', schema: { $ref: 'https://schemas.rental.example.com/CarResponse.json' } },
      204: { description: 'Car', schema: { $ref: 'https://schemas.rental.example.com/CarResponse' } },
      205: { $ref: 42 },
      206: { description: 'Car', schema: { $ref: null } },
    };
    expect(await findings(document)).toEqual(sorted([
      at('paths /cars/{carId} get responses 200 schema', '#/definitions/carresponse'),
      at('paths /cars/{carId} get responses 201', '#/responses/CarResponse '),
      at('paths /cars/{carId} get responses 202', '#/responses/CarResponses'),
      at('paths /cars/{carId} get responses 203 schema', 'https://schemas.rental.example.com/CarResponse.json'),
    ]));
  });

  test.each([
    ['Notice', { 'default-suffix': 'Notice' }, 'Notice'],
    ['Error', { 'default-suffix': 'Error' }, 'Error'],
    ['a padded value, trimmed', { 'default-suffix': '  Response  ' }, 'Response'],
    ['lowercase response, compared case-sensitively', { 'default-suffix': 'response' }, 'response'],
    ['the file extension .yaml', { 'default-suffix': '.yaml' }, '.yaml'],
    ['a regex-looking value, compared literally', { 'default-suffix': '.*Response$' }, '.*Response$'],
  ])('default-suffix %s', async (_label, options, suffix) => {
    expect(await findings(failExample, options)).toEqual(expectedFor(suffix));
  });

  test.each([
    ['an empty string', { 'default-suffix': '' }],
    ['only spaces', { 'default-suffix': '   ' }],
    ['null', { 'default-suffix': null }],
    ['a number', { 'default-suffix': 42 }],
    ['a list', { 'default-suffix': ['Notice'] }],
    ['the match option of the old core pattern', { match: '.*Notice$' }],
  ])('default-suffix falls back to Response with %s', async (_label, options) => {
    expect(await findings(failExample, options)).toEqual(expectedFor('Response'));
  });

  test.each([300, 3000])('a generated document with %i operations', async (size) => {
    const expected = Array.from({ length: size }, (_v, i) => i).filter((i) => i % 7 === 3)
      .map((i) => at(['paths', `/invoices/i${i}`, 'get', 'responses', '200', 'schema'], `#/definitions/Invoice${i}`));
    expect(await findings(failVeryLarge(size))).toEqual(sorted(expected));
    expect(await findings(okVeryLarge(size))).toEqual([]);
  });
});
