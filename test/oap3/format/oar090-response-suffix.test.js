const { linterForRule } = require('../../helpers/utils');
const responseRefSuffix = require('../../../functions/apq-response-ref-suffix');

const failExample = require('./OAR090/fail-example');
const okExample = require('./OAR090/ok-example');
const failRefs = require('./OAR090/fail-refs');
const okRefs = require('./OAR090/ok-refs');
const failExample31 = require('./OAR090/fail-example-31');
const okExample31 = require('./OAR090/ok-example-31');
const failExample320 = require('./OAR090/fail-example-320');
const okExample320 = require('./OAR090/ok-example-320');
const failVeryLarge = require('./OAR090/fail-very-large');
const okVeryLarge = require('./OAR090/ok-very-large');

const RULE = 'apiq:OAR090';
const SELF = 'https://api.health.example.com/appointments/openapi.yaml';
const at = (path, ref, suffix = 'Response') => [
  [...(Array.isArray(path) ? path : path.split(' ')), '$ref'],
  `OAR090: The response $ref '${ref}' must end with the suffix '${suffix}'.`,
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

const CALLBACK = ['paths', '/reservations', 'post', 'callbacks', 'reservationConfirmed', '{$request.body#/callbackUrl}', 'post', 'responses', '200'];
const CHECKED_IN_FAIL_EXAMPLE = [
  ['paths /reservations get responses 200', '#/components/responses/ReservationList'],
  ['paths /reservations get responses default', '#/components/responses/ErrorResponse'],
  ['paths /reservations post responses 201', '#/components/responses/ReservationCreatedResponse'],
  ['paths /reservations post responses 4XX', '#/components/responses/ClientError'],
  [CALLBACK, '#/components/responses/CallbackAck'],
  ['paths /reservations/{reservationId} get responses 200', 'common.yaml#/components/responses/Reservation'],
  ['paths /reservations/{reservationId} put responses 200', './responses/reservationUpdated.yaml'],
  ['paths /reservations/{reservationId} patch responses 200', '#/components/responses/ReservationResponse'],
  ['paths /reservations/{reservationId} delete responses 204', '#/components/responses/NoContent'],
  ['paths /reservations/{reservationId} head responses 200', '#/components/responses/HeadResponse'],
  ['paths /reservations/{reservationId} options responses 200', '#/components/responses/optionsresponse'],
  ['paths /reservations/{reservationId} trace responses 200', '#/components/responses/TraceResult'],
  ['paths /guests post responses 409', '#/components/responses/GuestConflictAlias'],
  ['components responses GuestConflictAlias', '#/components/responses/GuestConflict'],
  ['components responses NotFoundAliasResponse', '#/components/responses/NotFoundResponse'],
  ['components callbacks AuditEvent {$request.body#/auditUrl} post responses 202', '#/components/responses/AuditAck'],
];
const expectedFor = (suffix) => sorted(CHECKED_IN_FAIL_EXAMPLE
  .filter(([, ref]) => !ref.endsWith(suffix))
  .map(([path, ref]) => at(path, ref, suffix)));

const FAIL_31_FROM_PATHS = [
  at('paths /shipments post responses 201', '#/components/responses/ShipmentCreated'),
  at('components pathItems Labels get responses 200', '#/components/responses/LabelFile'),
  at('paths /shipments/{shipmentId} put responses 200', '#/components/responses/ShipmentUpdated'),
  at('components pathItems Shipment patch responses 200', '#/components/responses/ShipmentPatched'),
  at('components responses labelAliasResponse', '#/components/responses/LabelFile'),
];
const FAIL_31 = [
  ...FAIL_31_FROM_PATHS,
  at('webhooks shipmentDelivered post responses 200', '#/components/responses/DeliveryAck'),
  at('components pathItems ShipmentStatus post responses 200', '#/components/responses/StatusAck'),
  at('components pathItems Unreferenced post responses 200', '#/components/responses/UnreferencedResult'),
];
const CANCELLED = ['paths', '/appointments/{appointmentId}/cancel', 'post', 'callbacks', 'cancelled', '{$request.body#/callbackUrl}'];
const FAIL_320 = [
  at('paths /appointments get responses 200', '#/components/responses/AppointmentList'),
  at('paths /appointments query responses 200', '#/components/responses/SearchResult'),
  at('paths /appointments additionalOperations COPY responses 201', `${SELF}#/components/responses/CopyResult`),
  at([...CANCELLED, 'query', 'responses', '200'], '#/components/responses/CallbackResult'),
  at([...CANCELLED, 'additionalOperations', 'NOTIFY', 'responses', '202'], '#/components/responses/NotifyAck'),
  at('x-shared-responses hopResponse', '#/components/responses/hopTarget'),
  at('webhooks appointmentReminder post responses 200', '#/components/responses/ReminderAck'),
  at('webhooks appointmentReminder additionalOperations NOTIFY responses 202', '#/components/responses/ReminderReceipt'),
  at('components responses alias', `${SELF}#/components/responses/aliasTarget`),
  at('components pathItems Appointment patch responses 200', '#/components/responses/AppointmentPatched'),
  at('components pathItems Appointment query responses 200', '#/components/responses/HistoryResult'),
];

beforeAll(async () => {
  linter = await linterForRule(RULE);
  return linter;
});

describe('apiq:OAR090 - OpenAPI 3.0', () => {
  test('flags the responses of every verb, status code range and default, callbacks, literal external $refs and components.responses entries that are a $ref, as warnings', async () => {
    const results = (await linter.run(failExample)).filter((r) => r.code === RULE);
    expect(results.every((r) => r.severity === 1)).toBe(true);
    expect(await findings(failExample)).toEqual(expectedFor('Response'));
  });

  test('ignores inline responses, schema, header, link, parameter and request body $refs, x- keys, and webhooks, pathItems, query and additionalOperations', async () => {
    expect(await findings(okExample)).toEqual([]);
  });

  test('follows path item, operation, responses, callback and response $refs, reporting each $ref once where it is written', async () => {
    expect(await findings(failRefs)).toEqual(sorted([
      at('x-path-templates Vehicles get responses 200', '#/components/responses/VehicleList'),
      at(['x-path-templates', 'Reports v2', 'get', 'responses', '200'], '#/components/responses/ReportFile'),
      at('x-path-templates /files/{fileId} get responses 200', '#/components/responses/FileContent'),
      at('x-operations archive responses 202', '#/components/responses/ArchiveAccepted'),
      at('x-response-sets bulk 200', '#/components/responses/BulkResult'),
      at('paths /vehicles/bulk post responses 200', '#/components/responses/loop'),
      at('components responses loop', '#/components/responses/loop'),
      at('paths /vehicles/bulk put responses 200', '#/components/responses/missing'),
      at('components responses ChainStartResponse', '#/components/responses/ChainMiddle'),
      at('components responses purge/modeResponse', '#/components/responses/purgeMode'),
      at('components callbacks StatusEvent {$request.body#/statusUrl} post responses 200', '#/components/responses/StatusAck'),
      at('x-path-templates ServiceDueCallback post responses 200', '#/components/responses/ServiceDueAck'),
    ]));
  });

  test('ignores circular, dangling and external path items, operations, responses and callbacks, and unreferenced templates', async () => {
    expect(await findings(okRefs)).toEqual([]);
  });

  test('the suffix is compared literally and case-sensitively with the end of the whole $ref', async () => {
    const document = clone(okExample);
    document.paths['/guests'].get.responses = {
      200: { $ref: '#/components/responses/guestresponse' },
      201: { $ref: '#/components/responses/GuestResponse ' },
      202: { $ref: '#/components/responses/GuestResponses' },
      203: { $ref: 'https://schemas.hotels.example.com/responses/GuestResponse.json' },
      204: { $ref: 'https://schemas.hotels.example.com/responses/GuestResponse' },
      205: { $ref: 42 },
      206: { $ref: null },
    };
    expect(await findings(document)).toEqual(sorted([
      at('paths /guests get responses 200', '#/components/responses/guestresponse'),
      at('paths /guests get responses 201', '#/components/responses/GuestResponse '),
      at('paths /guests get responses 202', '#/components/responses/GuestResponses'),
      at('paths /guests get responses 203', 'https://schemas.hotels.example.com/responses/GuestResponse.json'),
    ]));
  });

  test('webhooks and unreferenced components.pathItems are not OpenAPI 3.0, but path items reached through $ref are', async () => {
    expect(await findings(withVersion(failExample31, '3.0.3'))).toEqual(sorted(FAIL_31_FROM_PATHS));
  });

  test.each([
    ['Ack', { 'default-suffix': 'Ack' }, 'Ack'],
    ['Result', { 'default-suffix': 'Result' }, 'Result'],
    ['a padded value, trimmed', { 'default-suffix': '\tResponse ' }, 'Response'],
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
    ['a boolean', { 'default-suffix': false }],
    ['a list', { 'default-suffix': ['Ack'] }],
    ['the match option of the old core pattern', { match: '.*Ack$' }],
  ])('default-suffix falls back to Response with %s', async (_label, options) => {
    expect(await findings(failExample, options)).toEqual(expectedFor('Response'));
  });
});

describe('apiq:OAR090 - OpenAPI 3.1', () => {
  test('evaluates webhooks, every components.pathItems entry and $ref path items with siblings, and Reference Objects with summary and description', async () => {
    expect(await findings(failExample31)).toEqual(sorted(FAIL_31));
  });

  test('accepts $refs ending in Response and ignores query and additionalOperations, which are not OpenAPI 3.1 operations', async () => {
    expect(await findings(okExample31)).toEqual([]);
  });

  test('$self is not followed and query, additionalOperations are not checked before OpenAPI 3.2', async () => {
    expect(await findings(withVersion(failExample320, '3.1.1'))).toEqual(sorted([
      at('paths /appointments get responses 200', '#/components/responses/AppointmentList'),
      at('webhooks appointmentReminder post responses 200', '#/components/responses/ReminderAck'),
      at('components responses alias', `${SELF}#/components/responses/aliasTarget`),
      at('components pathItems Appointment patch responses 200', '#/components/responses/AppointmentPatched'),
    ]));
  });

  test('default-suffix applies to webhooks and components.pathItems too', async () => {
    const results = await findings(okExample31, { 'default-suffix': 'Ack' });
    expect(results.length).toBeGreaterThan(6);
    expect(results.some(([path]) => path[0] === 'webhooks')).toBe(true);
    expect(results.some(([path]) => path[0] === 'components' && path[1] === 'pathItems')).toBe(true);
  });
});

describe('apiq:OAR090 - OpenAPI 3.2', () => {
  test('evaluates query, additionalOperations, callbacks and webhooks, and follows $self $refs', async () => {
    expect(await findings(failExample320)).toEqual(sorted(FAIL_320));
  });

  test('accepts $refs ending in Response, also $self and other-document URIs, and ignores components.mediaTypes', async () => {
    expect(await findings(okExample320)).toEqual([]);
  });

  test('query and additionalOperations of an OpenAPI 3.1 document become operations in 3.2', async () => {
    expect(await findings(withVersion(failExample31, '3.2.0'))).toEqual(sorted([
      ...FAIL_31,
      at('paths /carriers query responses 200', '#/components/responses/notAnOperation'),
      at('paths /carriers additionalOperations COPY responses 201', '#/components/responses/notAnOperation'),
    ]));
  });

  test('default-suffix applies to query, additionalOperations and $self chains', async () => {
    const results = await findings(failExample320, { 'default-suffix': 'Target' });
    expect(results).toEqual(expect.arrayContaining([
      at('paths /appointments query responses 200', '#/components/responses/SearchResult', 'Target'),
      at('paths /appointments additionalOperations PURGE responses 200', '#/components/responses/PurgeResponse', 'Target'),
      at('components responses selfChainResponse', `${SELF}#/x-shared-responses/hopResponse`, 'Target'),
    ]));
    expect(results.some(([path]) => path.join(' ') === 'x-shared-responses hopResponse $ref')).toBe(false);
  });
});

describe('apiq:OAR090 - generated documents', () => {
  test.each([['3.0.3', 300], ['3.0.3', 3000], ['3.1.0', 300], ['3.1.0', 3000], ['3.2.0', 300], ['3.2.0', 3000]])('%s with %i operations', async (version, size) => {
    const expected = Array.from({ length: size }, (_v, i) => i).filter((i) => i % 7 === 3)
      .map((i) => at(['paths', `/invoices/i${i}`, 'get', 'responses', '200'], `#/components/responses/Invoice${i}Result`));
    expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
    expect(await findings(okVeryLarge(version, size))).toEqual([]);
  });
});

describe('apiq:OAR090 - the function', () => {
  test('returns nothing for a root that is not an OpenAPI object', () => {
    expect(responseRefSuffix(null, {}, {})).toEqual([]);
    expect(responseRefSuffix('openapi: 3.0.3', {}, {})).toEqual([]);
    expect(responseRefSuffix({ info: {}, paths: {} }, {}, {})).toEqual([]);
  });

  test('follows $refs into the documents of the inventory and reports them on the $ref of the root document', () => {
    const shared = {
      components: {
        responses: {
          Booking: { $ref: '#/components/responses/BookingData' },
          BookingData: { description: 'Booking' },
          ListResponse: { $ref: '../common/errors.yaml#/responses/Fault' },
        },
      },
    };
    const context = {
      rule: { name: 'apiq:OAR090' },
      document: { getRangeForJsonPath: (path) => (path.length <= 5 ? {} : undefined) },
      documentInventory: {
        source: 'C:/specs/hotels/openapi.yaml',
        referencedDocuments: {
          'C:/specs/hotels/shared.yaml': { data: shared },
          'c:/specs/common/errors.yaml': { data: { responses: { Fault: { description: 'Fault' } } } },
          'C:/specs/hotels/empty.yaml': null,
        },
      },
    };
    const responses = {
      200: { $ref: 'shared.yaml#/components/responses/Booking' },
      201: { $ref: './sub/../shared.yaml#/components/responses/ListResponse' },
      202: { $ref: '#/components/responses/%E0%A4%A' },
      203: { $ref: 'bad%E0.yaml#/responses/Fault' },
      204: { $ref: '/abs/errors.yaml#/responses/Fault' },
      205: { $ref: 'empty.yaml#/responses/Fault' },
      206: { $ref: '../common/errors.yaml' },
      207: { $ref: '#/x-fallbacks/0' },
      208: { $ref: '#/' },
    };
    const message = (ref) => `OAR090: The response $ref '${ref}' must end with the suffix 'Response'.`;
    const on = (code) => ['paths', '/hotels', 'get', 'responses', code];
    const document = {
      openapi: '3.0.3',
      paths: { '/hotels': { get: { responses } } },
      'x-fallbacks': [{ $ref: '#/components/responses/Fault' }],
      components: { responses: { Fault: { description: 'Fault' } } },
    };
    expect(responseRefSuffix(document, {}, context)).toEqual([
      { message: message('shared.yaml#/components/responses/Booking'), path: on('200') },
      { message: message('#/components/responses/BookingData'), path: on('200') },
      { message: message('../common/errors.yaml#/responses/Fault'), path: on('201') },
      { message: message('#/components/responses/%E0%A4%A'), path: on('202') },
      { message: message('bad%E0.yaml#/responses/Fault'), path: on('203') },
      { message: message('/abs/errors.yaml#/responses/Fault'), path: on('204') },
      { message: message('empty.yaml#/responses/Fault'), path: on('205') },
      { message: message('../common/errors.yaml'), path: on('206') },
      { message: message('#/x-fallbacks/0'), path: on('207') },
      { message: message('#/components/responses/Fault'), path: ['x-fallbacks', 0, '$ref'] },
      { message: message('#/'), path: on('208') },
    ]);
  });

  test('keeps the whole path when no part of it can be located, and a parent segment never climbs above the root folder', () => {
    const context = {
      rule: { name: 'apiq:OAR090' },
      document: { getRangeForJsonPath: () => undefined },
      documentInventory: { source: 'openapi.yaml', referencedDocuments: {} },
    };
    const document = { openapi: '3.0.3', paths: { '/hotels': { get: { responses: { 200: { $ref: '../errors.yaml#/responses/Fault' } } } } } };
    expect(responseRefSuffix(document, {}, context)).toEqual([
      {
        message: "OAR090: The response $ref '../errors.yaml#/responses/Fault' must end with the suffix 'Response'.",
        path: ['paths', '/hotels', 'get', 'responses', '200', '$ref'],
      },
    ]);
  });

  test('uses the OAR090 code and the Response suffix without rule name or options', () => {
    const document = { openapi: '3.0.3', paths: { '/a': { get: { responses: { 200: { $ref: '#/components/responses/Invoice' } } } } } };
    expect(responseRefSuffix(document, undefined, undefined)).toEqual([
      {
        message: "OAR090: The response $ref '#/components/responses/Invoice' must end with the suffix 'Response'.",
        path: ['paths', '/a', 'get', 'responses', '200', '$ref'],
      },
    ]);
  });
});
