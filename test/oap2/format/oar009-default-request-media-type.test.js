const { Document } = require('@stoplight/spectral-core');
const Parsers = require('@stoplight/spectral-parsers');
const { linterForRule } = require('../../helpers/utils');

const failConsumes = require('./OAR009/fail-consumes');
const okConsumes = require('./OAR009/ok-consumes');
const failWithoutGlobalConsumes = require('./OAR009/fail-without-global-consumes');
const okWithoutGlobalConsumes = require('./OAR009/ok-without-global-consumes');

const RULE = 'apiq:OAR009';
const MESSAGE = 'OAR009: Default request media type is mandatory.';

let linter;

const asDocument = (fixture) => new Document(JSON.stringify(fixture, null, 2), Parsers.Json, 'swagger.json');

const reportedPaths = async (fixture, ruleLinter = linter) => {
  const results = await ruleLinter.run(asDocument(fixture));
  results.forEach((result) => {
    expect(result.code).toBe(RULE);
    expect(result.message).toBe(MESSAGE);
  });
  return results.map((result) => result.path.join('.')).sort();
};

beforeAll(async () => {
  linter = await linterForRule(RULE);
  return linter;
});

describe('apiq:OAR009 Swagger 2.0 with the default options', () => {
  test('reports the global consumes and every operation consumes without application/json, and an empty consumes with a body', async () => {
    expect(await reportedPaths(failConsumes)).toEqual([
      'consumes',
      'paths./customers/{customerId}.options.consumes',
      'paths./customers/{customerId}.patch.consumes',
      'paths./customers/{customerId}.put.consumes',
      'paths./customers/{customerId}/documents.post.consumes',
    ]);
  });

  test('accepts consumes lists that include application/json in any case, and an empty consumes without a body', async () => {
    expect(await reportedPaths(okConsumes)).toEqual([]);
  });

  test('reports operations with a body or formData parameter and no consumes, including path-level and $ref parameters', async () => {
    expect(await reportedPaths(failWithoutGlobalConsumes)).toEqual([
      'paths./items.post',
      'paths./items/{itemId}.delete',
      'paths./items/{itemId}.put',
      'paths./items/{itemId}/photo.post',
    ]);
  });

  test('does not report operations without a payload when no consumes is declared', async () => {
    expect(await reportedPaths(okWithoutGlobalConsumes)).toEqual([]);
  });
});

describe('apiq:OAR009 Swagger 2.0 with modified options', () => {
  const linterWith = (functionOptions) => linterForRule(RULE, { functionOptions });

  test('media-type-exceptions accepts the listed media types instead of the default', async () => {
    const custom = await linterWith({ 'media-type-exceptions': 'multipart/form-data, TEXT/PLAIN,application/xml' });
    expect(await reportedPaths(failConsumes, custom)).toEqual(['paths./customers/{customerId}.patch.consumes']);
  });

  test('default-media-type replaces application/json', async () => {
    const custom = await linterWith({ 'default-media-type': 'Application/XML' });
    expect(await reportedPaths(failConsumes, custom)).toEqual([
      'paths./customers/{customerId}.patch.consumes',
      'paths./customers/{customerId}.put.consumes',
      'paths./customers/{customerId}/documents.post.consumes',
      'paths./customers/{customerId}/documents.put.consumes',
    ]);
  });

  test('an exception never accepts an operation with a payload and no consumes', async () => {
    const custom = await linterWith({ 'default-media-type': 'application/xml', 'media-type-exceptions': 'multipart/form-data' });
    expect(await reportedPaths(failWithoutGlobalConsumes, custom)).toEqual([
      'paths./items.post',
      'paths./items/{itemId}.delete',
      'paths./items/{itemId}.put',
      'paths./items/{itemId}/photo.patch.consumes',
      'paths./items/{itemId}/photo.post',
    ]);
    expect(await reportedPaths(okWithoutGlobalConsumes, custom)).toEqual([
      'paths./items.post.consumes',
      'paths./items/{itemId}.delete.consumes',
      'paths./items/{itemId}.put.consumes',
      'paths./items/{itemId}/photo.patch.consumes',
    ]);
  });

  test.each([
    ['blank', { 'default-media-type': '', 'media-type-exceptions': '  ' }],
    ['null', { 'default-media-type': null, 'media-type-exceptions': null }],
    ['a dash', { 'media-type-exceptions': '-' }],
  ])('%s options fall back to application/json without exceptions', async (_label, functionOptions) => {
    const custom = await linterWith(functionOptions);
    expect((await reportedPaths(failConsumes, custom)).length).toBe(5);
    expect(await reportedPaths(okConsumes, custom)).toEqual([]);
  });
});
