const { Document } = require('@stoplight/spectral-core');
const Parsers = require('@stoplight/spectral-parsers');
const { linterForRule } = require('../../helpers/utils');

const failPlain = require('./OAR009/fail/plain.json');
const okPlain = require('./OAR009/ok/plain.json');
const failRequestBodies = require('./OAR009/fail-request-bodies');
const okRequestBodies = require('./OAR009/ok-request-bodies');
const failRequestBodies31 = require('./OAR009/fail-request-bodies-31');
const okRequestBodies31 = require('./OAR009/ok-request-bodies-31');
const failRequestBodies320 = require('./OAR009/fail-request-bodies-320');
const okRequestBodies320 = require('./OAR009/ok-request-bodies-320');

const RULE = 'apiq:OAR009';
const MESSAGE = 'OAR009: Default request media type is mandatory.';

let linter;

const asDocument = (fixture) => new Document(JSON.stringify(fixture, null, 2), Parsers.Json, 'openapi.json');

const reportedPaths = async (fixture, ruleLinter = linter) => {
  const results = await ruleLinter.run(asDocument(fixture));
  results.forEach((result) => {
    expect(result.code).toBe(RULE);
    expect(result.message).toBe(MESSAGE);
  });
  return results.map((result) => result.path.join('.')).sort();
};

const FAIL_30 = [
  'components.requestBodies.Attachment.content',
  'components.requestBodies.XmlNote.content',
  'paths./orders.post.callbacks.orderShipped.{$request.body#/callbackUrl}.post.requestBody.content',
  'paths./orders.post.requestBody.content',
  'paths./orders/{orderId}.delete.requestBody',
  'paths./orders/{orderId}.patch.requestBody.content',
  'paths./orders/{orderId}.put.requestBody.content',
  'paths./orders/{orderId}.trace.requestBody.content',
];

const FAIL_31 = [
  'components.pathItems.Refunds.post.requestBody.content',
  'components.requestBodies.Dispute.content',
  'paths./payments.post.requestBody.content',
  'webhooks.paymentSettled.post.requestBody.content',
];

const FAIL_320 = [
  'components.pathItems.ProductImages.put.requestBody.content',
  'paths./products.additionalOperations.COPY.requestBody.content',
  'paths./products.query.requestBody.content',
  'webhooks.productIndexed.query.requestBody.content',
];

beforeAll(async () => {
  linter = await linterForRule(RULE);
  return linter;
});

describe('apiq:OAR009 with the default options', () => {
  test('reports every request body without application/json, whatever the method', async () => {
    expect(await reportedPaths(failPlain)).toEqual([
      'paths./pets.delete.requestBody.content',
      'paths./pets.patch.requestBody.content',
      'paths./pets.post.requestBody.content',
      'paths./pets.put.requestBody.content',
    ]);
  });

  test('accepts request bodies with application/json', async () => {
    expect(await reportedPaths(okPlain)).toEqual([]);
  });

  test('3.0 reports request bodies of operations, callbacks and $refs once, and never responses, parameters or schemas', async () => {
    expect(await reportedPaths(failRequestBodies)).toEqual(FAIL_30);
  });

  test('3.0 compliant counterpart, including mixed case and a second media type next to the default', async () => {
    expect(await reportedPaths(okRequestBodies)).toEqual([]);
  });

  test('3.1 reports webhooks, components.pathItems behind a $ref and a $ref with siblings, but not query or additionalOperations', async () => {
    expect(await reportedPaths(failRequestBodies31)).toEqual(FAIL_31);
  });

  test('3.1 compliant counterpart', async () => {
    expect(await reportedPaths(okRequestBodies31)).toEqual([]);
  });

  test('3.2 reports query, additionalOperations and webhooks', async () => {
    expect(await reportedPaths(failRequestBodies320)).toEqual(FAIL_320);
  });

  test('3.2 compliant counterpart', async () => {
    expect(await reportedPaths(okRequestBodies320)).toEqual([]);
  });
});

describe('apiq:OAR009 with modified options', () => {
  const linterWith = (functionOptions) => linterForRule(RULE, { functionOptions });

  test('media-type-exceptions accepts the listed media types instead of the default', async () => {
    const custom = await linterWith({ 'media-type-exceptions': 'multipart/form-data,image/png,text/plain' });
    expect(await reportedPaths(failRequestBodies, custom)).toEqual([
      'components.requestBodies.XmlNote.content',
      'paths./orders.post.requestBody.content',
      'paths./orders/{orderId}.delete.requestBody',
      'paths./orders/{orderId}.patch.requestBody.content',
      'paths./orders/{orderId}.trace.requestBody.content',
    ]);
  });

  test('media-type-exceptions is trimmed and case-insensitive, and never accepts a request body without media types', async () => {
    const custom = await linterWith({ 'media-type-exceptions': ' Multipart/Form-Data , IMAGE/PNG,text/plain,application/xml ,' });
    expect(await reportedPaths(failRequestBodies, custom)).toEqual([
      'paths./orders/{orderId}.delete.requestBody',
      'paths./orders/{orderId}.patch.requestBody.content',
    ]);
  });

  test('default-media-type replaces application/json', async () => {
    const custom = await linterWith({ 'default-media-type': 'application/xml' });
    expect(await reportedPaths(failRequestBodies, custom)).toEqual([
      'components.requestBodies.Attachment.content',
      'paths./orders.post.callbacks.orderShipped.{$request.body#/callbackUrl}.post.requestBody.content',
      'paths./orders/{orderId}.delete.requestBody',
      'paths./orders/{orderId}.patch.requestBody.content',
      'paths./orders/{orderId}.put.requestBody.content',
    ]);
    expect(await reportedPaths(okRequestBodies, custom)).toEqual([
      'components.requestBodies.Attachment.content',
      'components.requestBodies.JsonNote.content',
      'paths./orders.post.callbacks.orderShipped.{$request.body#/callbackUrl}.post.requestBody.content',
      'paths./orders/{orderId}.patch.requestBody.content',
      'paths./orders/{orderId}.put.requestBody.content',
      'paths./orders/{orderId}.trace.requestBody.content',
    ]);
  });

  test('default-media-type and media-type-exceptions combine, as saved by the reported style guide', async () => {
    const custom = await linterWith({ 'default-media-type': 'application/json', 'media-type-exceptions': 'multipart/form-data' });
    expect(await reportedPaths(failRequestBodies31, custom)).toEqual([
      'components.pathItems.Refunds.post.requestBody.content',
      'paths./payments.post.requestBody.content',
      'webhooks.paymentSettled.post.requestBody.content',
    ]);
  });

  test.each([
    ['blank', { 'default-media-type': '   ', 'media-type-exceptions': '' }],
    ['null', { 'default-media-type': null, 'media-type-exceptions': null }],
    ['a dash', { 'media-type-exceptions': '-' }],
    ['a non-string default', { 'default-media-type': 7 }],
  ])('%s options fall back to application/json without exceptions', async (_label, functionOptions) => {
    const custom = await linterWith(functionOptions);
    expect(await reportedPaths(failRequestBodies320, custom)).toEqual(FAIL_320);
    expect(await reportedPaths(okRequestBodies320, custom)).toEqual([]);
  });

  test('a list of exceptions is accepted', async () => {
    const custom = await linterWith({ 'media-type-exceptions': ['application/sql', 'application/xml'] });
    expect(await reportedPaths(failRequestBodies320, custom)).toEqual([
      'components.pathItems.ProductImages.put.requestBody.content',
      'webhooks.productIndexed.query.requestBody.content',
    ]);
  });
});
