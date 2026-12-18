const { linterForRule } = require('../../helpers/utils');
const requestBodyRefSuffix = require('../../../functions/apq-request-body-ref-suffix');

const failExample = require('./OAR089/fail-example');
const okExample = require('./OAR089/ok-example');
const failRefs = require('./OAR089/fail-refs');
const okRefs = require('./OAR089/ok-refs');
const failExample31 = require('./OAR089/fail-example-31');
const okExample31 = require('./OAR089/ok-example-31');
const failExample320 = require('./OAR089/fail-example-320');
const okExample320 = require('./OAR089/ok-example-320');
const failVeryLarge = require('./OAR089/fail-very-large');
const okVeryLarge = require('./OAR089/ok-very-large');

const RULE = 'apiq:OAR089';
const SELF = 'https://api.health.example.com/appointments/openapi.yaml';
const at = (path, ref, suffix = 'Body') => [
  [...(Array.isArray(path) ? path : path.split(' ')), '$ref'],
  `OAR089: The request body $ref '${ref}' must end with the suffix '${suffix}'.`,
];
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const clone = (value) => JSON.parse(JSON.stringify(value));
const withVersion = (document, openapi) => ({ ...clone(document), openapi });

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

const CALLBACK = ['paths', '/loans', 'post', 'callbacks', 'loanApproved', '{$request.body#/callbackUrl}', 'post', 'requestBody'];
const CHECKED_IN_FAIL_EXAMPLE = [
  ['paths /loans post requestBody', '#/components/requestBodies/LoanRequest'],
  [CALLBACK, '#/components/requestBodies/ApprovalPayload'],
  ['paths /loans put requestBody', '#/components/requestBodies/LoanBody'],
  ['paths /loans/{loanId} get requestBody', '#/components/requestBodies/searchbody'],
  ['paths /loans/{loanId} put requestBody', './bodies/loanUpdate.yaml'],
  ['paths /loans/{loanId} patch requestBody', 'common.yaml#/components/requestBodies/LoanPatch'],
  ['paths /loans/{loanId} delete requestBody', '#/components/requestBodies/CancellationBody'],
  ['paths /loans/{loanId} options requestBody', '#/components/requestBodies/PreflightBodies'],
  ['paths /loans/{loanId} head requestBody', '#/components/requestBodies/HeadCheck'],
  ['paths /loans/{loanId} trace requestBody', '#/components/requestBodies/TraceRequest'],
  ['paths /members post requestBody', '#/components/requestBodies/MemberAlias'],
  ['components requestBodies MemberAlias', '#/components/requestBodies/MemberCreate'],
  ['components requestBodies MemberBodyAlias', '#/components/requestBodies/MemberCreateBody'],
  ['components callbacks ReturnReminder {$request.body#/reminderUrl} post requestBody', '#/components/requestBodies/ReminderPayload'],
];
const expectedFor = (suffix) => sorted(CHECKED_IN_FAIL_EXAMPLE
  .filter(([, ref]) => !ref.endsWith(suffix))
  .map(([path, ref]) => at(path, ref, suffix)));

const FAIL_31_FROM_PATHS = [
  at('paths /shipments post requestBody', '#/components/requestBodies/ShipmentRequest'),
  at('components pathItems Labels post requestBody', '#/components/requestBodies/LabelRequest'),
  at('paths /shipments/{shipmentId} put requestBody', '#/components/requestBodies/ShipmentUpdate'),
  at('components pathItems Shipment patch requestBody', '#/components/requestBodies/ShipmentPatch'),
  at('components requestBodies labelAliasBody', '#/components/requestBodies/LabelRequest'),
];
const FAIL_31 = [
  ...FAIL_31_FROM_PATHS,
  at('webhooks shipmentDelivered post requestBody', '#/components/requestBodies/DeliveryEvent'),
  at('components pathItems ShipmentUpdated post requestBody', '#/components/requestBodies/StatusEvent'),
  at('components pathItems Unreferenced post requestBody', '#/components/requestBodies/UnreferencedRequest'),
];
const CANCELLED = ['paths', '/appointments/{appointmentId}/cancel', 'post', 'callbacks', 'cancelled', '{$request.body#/callbackUrl}'];
const FAIL_320 = [
  at('paths /appointments post requestBody', '#/components/requestBodies/AppointmentRequest'),
  at('paths /appointments query requestBody', '#/components/requestBodies/SearchFilters'),
  at('paths /appointments additionalOperations COPY requestBody', `${SELF}#/components/requestBodies/CopyTarget`),
  at([...CANCELLED, 'query', 'requestBody'], '#/components/requestBodies/CallbackFilter'),
  at([...CANCELLED, 'additionalOperations', 'NOTIFY', 'requestBody'], '#/components/requestBodies/NotifyChannel'),
  at('x-shared-bodies hopBody', '#/components/requestBodies/hopTarget'),
  at('webhooks appointmentReminder post requestBody', '#/components/requestBodies/ReminderChannel'),
  at('webhooks appointmentReminder additionalOperations NOTIFY requestBody', '#/components/requestBodies/ReminderSignature'),
  at('components requestBodies alias', `${SELF}#/components/requestBodies/aliasTarget`),
  at('components pathItems Appointment patch requestBody', '#/components/requestBodies/AppointmentPatch'),
  at('components pathItems Appointment query requestBody', '#/components/requestBodies/HistoryFilter'),
];

beforeAll(async () => {
  linter = await linterForRule(RULE);
  return linter;
});

describe('apiq:OAR089 - OpenAPI 3.0', () => {
  test('flags the request bodies of every verb and callbacks, literal external $refs and components.requestBodies entries that are a $ref, as warnings', async () => {
    const results = (await linter.run(failExample)).filter((r) => r.code === RULE);
    expect(results.every((r) => r.severity === 1)).toBe(true);
    expect(await findings(failExample)).toEqual(expectedFor('Body'));
  });

  test('ignores inline request bodies, schema $refs, links, x- keys, and webhooks, pathItems, query and additionalOperations', async () => {
    expect(await findings(okExample)).toEqual([]);
  });

  test('follows path item, operation, callback and request body $refs, reporting each $ref once where it is written', async () => {
    expect(await findings(failRefs)).toEqual(sorted([
      at('x-path-templates Orders post requestBody', '#/components/requestBodies/OrderRequest'),
      at(['x-path-templates', 'Reports v2', 'post', 'requestBody'], '#/components/requestBodies/ReportRequest'),
      at('x-path-templates /files/{fileId} put requestBody', '#/components/requestBodies/FileUpload'),
      at('x-operations archive requestBody', '#/components/requestBodies/ArchiveRequest'),
      at('paths /orders/bulk post requestBody', '#/components/requestBodies/loop'),
      at('components requestBodies loop', '#/components/requestBodies/loop'),
      at('paths /orders/bulk put requestBody', '#/components/requestBodies/missing'),
      at('components requestBodies ChainStartBody', '#/components/requestBodies/ChainMiddle'),
      at('components requestBodies purge/modeBody', '#/components/requestBodies/purgeMode'),
      at('components callbacks StatusEvent {$request.body#/statusUrl} post requestBody', '#/components/requestBodies/StatusPayload'),
      at('x-path-templates ShippedCallback post requestBody', '#/components/requestBodies/ShipmentNotice'),
    ]));
  });

  test('ignores circular, dangling and external path items, operations and callbacks, and unreferenced templates', async () => {
    expect(await findings(okRefs)).toEqual([]);
  });

  test('the suffix is compared literally and case-sensitively with the end of the whole $ref', async () => {
    const document = clone(okExample);
    document.paths['/members'].post.requestBody = { $ref: '#/components/requestBodies/memberbody' };
    document.paths['/members'].put.requestBody = { $ref: '#/components/requestBodies/MemberBody ' };
    document.paths['/members'].patch.requestBody = { $ref: '#/components/requestBodies/MemberBodys' };
    document.paths['/loans'].get.requestBody = { $ref: 'https://schemas.library.example.com/bodies/MemberBody.json' };
    document.paths['/loans'].put = { requestBody: { $ref: 'https://schemas.library.example.com/bodies/MemberBody' }, responses: {} };
    document.paths['/loans'].delete = { requestBody: { $ref: 42 }, responses: {} };
    document.paths['/loans'].patch = { requestBody: { $ref: null }, responses: {} };
    expect(await findings(document)).toEqual(sorted([
      at('paths /members post requestBody', '#/components/requestBodies/memberbody'),
      at('paths /members put requestBody', '#/components/requestBodies/MemberBody '),
      at('paths /members patch requestBody', '#/components/requestBodies/MemberBodys'),
      at('paths /loans get requestBody', 'https://schemas.library.example.com/bodies/MemberBody.json'),
    ]));
  });

  test('webhooks and unreferenced components.pathItems are not OpenAPI 3.0, but path items reached through $ref are', async () => {
    expect(await findings(withVersion(failExample31, '3.0.3'))).toEqual(sorted(FAIL_31_FROM_PATHS));
  });

  test.each([
    ['Payload', { 'default-suffix': 'Payload' }, 'Payload'],
    ['Request', { 'default-suffix': 'Request' }, 'Request'],
    ['a padded value, trimmed', { 'default-suffix': ' Body\t' }, 'Body'],
    ['lowercase body, compared case-sensitively', { 'default-suffix': 'body' }, 'body'],
    ['the file extension .yaml', { 'default-suffix': '.yaml' }, '.yaml'],
    ['a regex-looking value, compared literally', { 'default-suffix': 'Body$' }, 'Body$'],
  ])('default-suffix %s', async (_label, options, suffix) => {
    expect(await findings(failExample, options)).toEqual(expectedFor(suffix));
  });

  test.each([
    ['an empty string', { 'default-suffix': '' }],
    ['only spaces', { 'default-suffix': '   ' }],
    ['null', { 'default-suffix': null }],
    ['a number', { 'default-suffix': 42 }],
    ['a boolean', { 'default-suffix': true }],
    ['a list', { 'default-suffix': ['Payload'] }],
    ['the match option of the old core pattern', { match: 'Payload$' }],
  ])('default-suffix falls back to Body with %s', async (_label, options) => {
    expect(await findings(failExample, options)).toEqual(expectedFor('Body'));
  });
});

describe('apiq:OAR089 - OpenAPI 3.1', () => {
  test('evaluates webhooks, every components.pathItems entry and $ref path items with siblings, and Reference Objects with summary and description', async () => {
    expect(await findings(failExample31)).toEqual(sorted(FAIL_31));
  });

  test('accepts $refs ending in Body and ignores query and additionalOperations, which are not OpenAPI 3.1 operations', async () => {
    expect(await findings(okExample31)).toEqual([]);
  });

  test('$self is not followed and query, additionalOperations are not checked before OpenAPI 3.2', async () => {
    expect(await findings(withVersion(failExample320, '3.1.1'))).toEqual(sorted([
      at('paths /appointments post requestBody', '#/components/requestBodies/AppointmentRequest'),
      at('webhooks appointmentReminder post requestBody', '#/components/requestBodies/ReminderChannel'),
      at('components requestBodies alias', `${SELF}#/components/requestBodies/aliasTarget`),
      at('components pathItems Appointment patch requestBody', '#/components/requestBodies/AppointmentPatch'),
    ]));
  });

  test('default-suffix applies to webhooks and components.pathItems too', async () => {
    const results = await findings(okExample31, { 'default-suffix': 'Payload' });
    expect(results.length).toBeGreaterThan(6);
    expect(results.some(([path]) => path[0] === 'webhooks')).toBe(true);
    expect(results.some(([path]) => path[0] === 'components' && path[1] === 'pathItems')).toBe(true);
  });
});

describe('apiq:OAR089 - OpenAPI 3.2', () => {
  test('evaluates query, additionalOperations, callbacks and webhooks, and follows $self $refs', async () => {
    expect(await findings(failExample320)).toEqual(sorted(FAIL_320));
  });

  test('accepts $refs ending in Body, also $self and other-document URIs, and ignores components.mediaTypes', async () => {
    expect(await findings(okExample320)).toEqual([]);
  });

  test('query and additionalOperations of an OpenAPI 3.1 document become operations in 3.2', async () => {
    expect(await findings(withVersion(failExample31, '3.2.0'))).toEqual(sorted([
      ...FAIL_31,
      at('paths /carriers query requestBody', '#/components/requestBodies/notAnOperation'),
      at('paths /carriers additionalOperations COPY requestBody', '#/components/requestBodies/notAnOperation'),
    ]));
  });

  test('default-suffix applies to query, additionalOperations and $self chains', async () => {
    const results = await findings(failExample320, { 'default-suffix': 'Target' });
    expect(results).toEqual(expect.arrayContaining([
      at('paths /appointments query requestBody', '#/components/requestBodies/SearchFilters', 'Target'),
      at('paths /appointments additionalOperations PURGE requestBody', '#/components/requestBodies/PurgeReasonBody', 'Target'),
      at('components requestBodies selfChainBody', `${SELF}#/x-shared-bodies/hopBody`, 'Target'),
    ]));
    expect(results.some(([path]) => path.join(' ') === 'x-shared-bodies hopBody $ref')).toBe(false);
  });
});

describe('apiq:OAR089 - generated documents', () => {
  test.each([['3.0.3', 300], ['3.0.3', 3000], ['3.1.0', 300], ['3.1.0', 3000], ['3.2.0', 300], ['3.2.0', 3000]])('%s with %i operations', async (version, size) => {
    const expected = Array.from({ length: size }, (_v, i) => i).filter((i) => i % 7 === 3)
      .map((i) => at(['paths', `/tickets/t${i}`, 'post', 'requestBody'], `#/components/requestBodies/Ticket${i}Request`));
    expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
    expect(await findings(okVeryLarge(version, size))).toEqual([]);
  });
});

describe('apiq:OAR089 - the function', () => {
  test('returns nothing for a root that is not an OpenAPI 3 object', () => {
    expect(requestBodyRefSuffix(null, {}, {})).toEqual([]);
    expect(requestBodyRefSuffix([], {}, {})).toEqual([]);
    expect(requestBodyRefSuffix({ info: {}, paths: {} }, {}, {})).toEqual([]);
    expect(requestBodyRefSuffix({ swagger: '2.0', paths: { '/a': { post: { requestBody: { $ref: '#/x/LoanRequest' } } } } }, {}, {})).toEqual([]);
  });

  test('uses the OAR089 code and the Body suffix without rule name or options', () => {
    const document = { openapi: '3.0.3', paths: { '/a': { post: { requestBody: { $ref: '#/components/requestBodies/LoanRequest' } } } } };
    expect(requestBodyRefSuffix(document, undefined, undefined)).toEqual([
      {
        message: "OAR089: The request body $ref '#/components/requestBodies/LoanRequest' must end with the suffix 'Body'.",
        path: ['paths', '/a', 'post', 'requestBody', '$ref'],
      },
    ]);
  });
});
