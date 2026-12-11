const { linterForRule } = require('../../helpers/utils');

const customField = require('../../../functions/apq-custom-field');

let linter;

const oar113fail = require('./OAR113/fail-example');
const oar113ok = require('./OAR113/ok-example');

const failParams = require('./OAR113/fail-params');
const okParams = require('./OAR113/ok-params');
const failVeryLarge = require('./OAR113/fail-very-large');
const okVeryLarge = require('./OAR113/ok-very-large');
const failExample31 = require('./OAR113/fail-example-31');
const okExample31 = require('./OAR113/ok-example-31');
const failExample320 = require('./OAR113/fail-example-320');
const okExample320 = require('./OAR113/ok-example-320');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR113');
  return linter;
});

test('apiq:OAR113 should find errors', () => {
  return linter.run(oar113fail).then((results) => {
    expect(results.length).toBe(5);
  });
});

test('apiq:OAR113 should find no errors', () => {
  return linter.run(oar113ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

const RULE = 'apiq:OAR113';
const F = 'x-custom-example';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const miss = (path, name = F) => [path.map(String), `OAR113: Field or extension ${name} must be at the assigned location`];
const absent = (token) => [[], `OAR113: The location ${token} is not present.`];
const op = (path, method, ...rest) => ['paths', path, method, ...rest];
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const DEFAULT = [miss(op('/d', 'get', 'responses', '200'))];

test.each([
  ['the shipped options', {}, DEFAULT],
  ['a blank fieldName', { fieldName: '' }, DEFAULT],
  ['a fieldName of spaces', { fieldName: '   ' }, DEFAULT],
  ['a numeric fieldName', { fieldName: 42 }, DEFAULT],
  ['a padded fieldName', { fieldName: ' x-custom-example ' }, DEFAULT],
  ['another extension', { fieldName: 'x-owner' }, ['/a', '/b', '/c', '/d'].map((p) => miss(op(p, 'get', 'responses', '200'), 'x-owner'))],
  ['a standard field on every response', { fieldName: 'description', fieldLocation: 'response' }, [miss(op('/a', 'get', 'responses', '404'), 'description')]],
  ['a blank fieldLocation', { fieldLocation: '' }, DEFAULT],
  ['a fieldLocation list', { fieldLocation: ['path', 'operation_get', 'response_200'] }, DEFAULT],
  ['a padded fieldLocation in another case', { fieldLocation: 'PATH, Operation_GET , RESPONSE_200' }, DEFAULT],
  ['path only', { fieldLocation: 'path' }, [miss(['paths', '/b']), miss(['paths', '/c']), miss(['paths', '/d'])]],
  ['every operation', { fieldLocation: 'operation' }, [miss(op('/a', 'get')), miss(op('/b', 'post')), miss(op('/c', 'get')), miss(op('/c', 'delete')), miss(op('/d', 'get'))]],
  ['path and every operation', { fieldLocation: 'path,operation' }, [miss(op('/b', 'post')), miss(op('/c', 'get')), miss(op('/c', 'delete')), miss(op('/d', 'get'))]],
  ['two methods', { fieldLocation: 'operation_get,operation_post' }, [miss(op('/a', 'get')), miss(op('/b', 'post')), miss(op('/c', 'get')), miss(op('/d', 'get'))]],
  ['every response', { fieldLocation: 'response' }, [
    miss(op('/a', 'get', 'responses', '200')), miss(op('/a', 'get', 'responses', '404')), miss(op('/b', 'get', 'responses', '200')),
    miss(op('/b', 'get', 'responses', 'default')), miss(op('/b', 'post', 'responses', '200')), miss(op('/b', 'post', 'responses', '201')),
    miss(op('/c', 'get', 'responses', '404')), miss(op('/c', 'delete', 'responses', '204')), miss(op('/d', 'get', 'responses', '200')),
    miss(op('/d', 'get', 'responses', 'default')), miss(op('/d', 'put', 'responses', '200')),
  ]],
  ['every operation and its 200', { fieldLocation: 'operation,response_200' }, [miss(op('/a', 'get', 'responses', '200')), miss(op('/b', 'post', 'responses', '200')), miss(op('/d', 'get', 'responses', '200'))]],
  ['path and 200 without operations, so an operation field does not count', { fieldLocation: 'path,response_200' }, [
    miss(op('/b', 'get', 'responses', '200')), miss(op('/b', 'post', 'responses', '200')), miss(op('/d', 'get', 'responses', '200')), miss(op('/d', 'put', 'responses', '200')),
  ]],
  ['the default response', { fieldLocation: 'response_default' }, [miss(op('/b', 'get', 'responses', 'default')), miss(op('/d', 'get', 'responses', 'default'))]],
  ['GET and its 404', { fieldLocation: 'operation_get,response_404' }, [miss(op('/a', 'get', 'responses', '404')), miss(op('/c', 'get', 'responses', '404'))]],
  ['info', { fieldLocation: 'info' }, [miss(['info'])]],
  ['info with a field it has', { fieldLocation: 'info', fieldName: 'x-owner' }, []],
  ['components', { fieldLocation: 'components' }, [miss(['components'])]],
  ['every schema', { fieldLocation: 'schema' }, [miss(['components', 'schemas', 'Line'])]],
  ['every parameter, once', { fieldLocation: 'parameter' }, [miss(['components', 'parameters', 'Limit']), miss(['paths', '/d', 'parameters', 0])]],
  ['every header, once', { fieldLocation: 'header' }, [miss(['components', 'responses', 'Error', 'headers', 'X-Error'])]],
  ['servers, a root list', { fieldLocation: 'servers' }, [miss(['servers', 0])]],
  ['the paths object', { fieldLocation: 'paths' }, [miss(['paths'])]],
  ['a root key the document lacks', { fieldLocation: 'externalDocs' }, [absent('externalDocs')]],
  ['an unknown location', { fieldLocation: 'operations' }, [absent('operations')]],
  ['a fieldLocation of another type', { fieldLocation: 7 }, DEFAULT],
  ['a root key with a scalar value', { fieldLocation: 'openapi' }, []],
  ['several kinds at once', { fieldLocation: 'info,schema,path' }, [miss(['info']), miss(['components', 'schemas', 'Line']), miss(['paths', '/b']), miss(['paths', '/c']), miss(['paths', '/d'])]],
])('apiq:OAR113 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(expected));
  const defaultField = typeof functionOptions.fieldName !== 'string' || ['', F].includes(functionOptions.fieldName.trim());
  if (defaultField && !expected.some(([, message]) => message.endsWith('not present.'))) expect(await findings(okParams, functionOptions)).toEqual([]);
});

test('apiq:OAR113 a field on the document root covers paths, operations and responses but not the other locations', async () => {
  const document = { ...failParams, [F]: 'root level' };
  expect(await findings(document)).toEqual([]);
  expect(await findings(document, { fieldLocation: 'response,info' })).toEqual([miss(['info'])]);
});

test('apq-custom-field ignores a document that is not an object and works without options', () => {
  const context = { path: [], rule: { name: 'apiq:OAR113' } };
  expect(customField(null, {}, context)).toEqual([]);
  expect(customField({ openapi: '3.0.3', paths: { '/a': { get: { responses: { 200: { description: 'Ok' } } } } } }, undefined, context)).toEqual([
    { message: 'OAR113: Field or extension x-custom-example must be at the assigned location', path: ['paths', '/a', 'get', 'responses', '200'] },
  ]);
});

test('apiq:OAR113 reports a document without paths once when path is a location', async () => {
  const { paths, ...document } = failParams;
  expect(await findings(document)).toEqual([absent('path')]);
  expect(await findings(document, { fieldLocation: 'operation,response' })).toEqual([]);
});

test.each([["3.0.3",300],["3.0.3",3000],["3.1.0",300],["3.1.0",3000],["3.2.0",300],["3.2.0",3000]])('apiq:OAR113 on a generated %s document with %i paths', async (version, size) => {
  const expected = Array.from({ length: size }, (_v, i) => i).filter((i) => i % 4 === 3).map((i) => miss(op(`/archive/documents/d${i}`, 'get', 'responses', '200')));
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});

test('apiq:OAR113 on OpenAPI 3.1 follows chained path item refs and skips webhooks, x- paths and unused path items', async () => {
  expect(await findings(failExample31)).toEqual(sorted([miss(op('/invoices', 'get', 'responses', '200')), miss(op('/invoices/{invoiceId}', 'get', 'responses', '200'))]));
  expect(await findings(okExample31)).toEqual([]);
});

test('apiq:OAR113 on OpenAPI 3.2 checks query and additionalOperations only when their method is listed', async () => {
  expect(await findings(failExample320)).toEqual([miss(op('/reports', 'get', 'responses', '200'))]);
  expect(await findings(failExample320, { fieldLocation: 'operation_query,operation_purge' })).toEqual(sorted([miss(op('/reports', 'query')), miss(op('/reports', 'additionalOperations', 'PURGE'))]));
  expect(await findings(okExample320)).toEqual([]);
  expect(await findings(okExample320, { fieldLocation: 'operation_query,operation_purge' })).toEqual([]);
});
