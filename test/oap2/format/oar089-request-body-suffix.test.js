const { linterForRule } = require('../../helpers/utils');

const okExample = require('./OAR089/ok-example');
const failExample3 = require('../../oap3/format/OAR089/fail-example');

const RULE = 'apiq:OAR089';

let linter;
const findings = async (document, functionOptions) => {
  const custom = functionOptions === undefined ? linter : await linterForRule(RULE, { functionOptions });
  return (await custom.run(document)).filter((r) => r.code === RULE);
};

beforeAll(async () => {
  linter = await linterForRule(RULE);
  return linter;
});

describe('apiq:OAR089 - Swagger 2.0', () => {
  test('Swagger 2.0 has no request bodies: requestBody keys, body parameters and x- extensions are never reported', async () => {
    expect(await findings(okExample)).toEqual([]);
  });

  test.each([
    ['Payload', { 'default-suffix': 'Payload' }],
    ['a suffix no $ref ends with', { 'default-suffix': 'zzz' }],
  ])('nothing is reported with default-suffix %s either', async (_label, options) => {
    expect(await findings(okExample, options)).toEqual([]);
  });

  test('an OpenAPI 3.0 document declared as Swagger 2.0 is not evaluated', async () => {
    const { openapi, ...rest } = JSON.parse(JSON.stringify(failExample3));
    expect(openapi).toBe('3.0.3');
    expect((await findings(failExample3)).length).toBeGreaterThan(0);
    expect(await findings({ swagger: '2.0', ...rest })).toEqual([]);
  });
});
