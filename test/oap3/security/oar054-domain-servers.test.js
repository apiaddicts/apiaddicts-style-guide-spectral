const { linterForRule } = require('../../helpers/utils');

const hostFormat = require('../../../functions/apq-host-format');

const oar054fail = require('./OAR054/fail-servers');
const oar054ok = require('./OAR054/ok-servers');
const failExample31 = require('./OAR054/fail-example-31');
const okExample31 = require('./OAR054/ok-example-31');
const failExample320 = require('./OAR054/fail-example-320');
const okExample320 = require('./OAR054/ok-example-320');
const failParams = require('./OAR054/fail-params');
const okParams = require('./OAR054/ok-params');
const failVeryLarge = require('./OAR054/fail-very-large');
const okVeryLarge = require('./OAR054/ok-very-large');

const RULE = 'apiq:OAR054';
const SONAR_HOST_REGEX = '^((\\*|[\\w\\d]+(-[\\w\\d]+)*)\\.)*(apiaddicts)(\\.org)$';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const wrongHost = (index, host) => [['servers', String(index), 'url'], `OAR054: Hostname ${host} must be a subdomain of the organization's domain name.`];
const noHost = (index) => [['servers', String(index), 'url'], 'OAR054: A hostname must be defined.'];

test('apiq:OAR054 should find errors', async () => {
  expect(await findings(oar054fail)).toEqual(sorted([
    wrongHost(0, 'api-dev.openfinance.es'),
    wrongHost(1, 'apiquality.io'),
    wrongHost(3, 'api.apiquality.io.attacker.net'),
    wrongHost(4, 'api.apiqualityXio'),
    noHost(7),
    wrongHost(8, '{environment}.apiquality.io'),
    wrongHost(9, '[2001:db8::10]'),
    wrongHost(10, 'api_vehicles.apiquality.io'),
    noHost(11),
  ]));
});

test('apiq:OAR054 should find no errors', async () => {
  expect(await findings(oar054ok)).toEqual([]);
});

test('apiq:OAR054 should find errors in OpenAPI 3.1, never in path item or webhook servers', async () => {
  expect(await findings(failExample31)).toEqual(sorted([wrongHost(0, 'payments.tolls.example.com'), noHost(2)]));
});

test('apiq:OAR054 should find no errors in OpenAPI 3.1', async () => {
  expect(await findings(okExample31)).toEqual([]);
});

test('apiq:OAR054 should find errors in OpenAPI 3.2, never in query or additional operation servers', async () => {
  expect(await findings(failExample320)).toEqual([wrongHost(1, 'parking.partner.example.org')]);
});

test('apiq:OAR054 should find no errors in OpenAPI 3.2', async () => {
  expect(await findings(okExample320)).toEqual([]);
});

test.each([
  ['the shipped options', undefined, [
    wrongHost(1, 'telemetry.apiaddicts.org'), wrongHost(2, 'apiaddicts.org'), wrongHost(3, '*.apiaddicts.org'), wrongHost(4, 'eu-west.fleet.example.com'),
  ]],
  ['the Sonar default', { 'host-regex': SONAR_HOST_REGEX }, [wrongHost(0, 'api.apiquality.io'), wrongHost(4, 'eu-west.fleet.example.com')]],
  ['a regex without anchors, which must match the whole host', { 'host-regex': '[a-z-]+\\.fleet\\.example\\.com' }, [
    wrongHost(0, 'api.apiquality.io'), wrongHost(1, 'telemetry.apiaddicts.org'), wrongHost(2, 'apiaddicts.org'), wrongHost(3, '*.apiaddicts.org'),
  ]],
  ['a regex written in uppercase', { 'host-regex': '.*\\.APIQUALITY\\.IO' }, [
    wrongHost(0, 'api.apiquality.io'), wrongHost(1, 'telemetry.apiaddicts.org'), wrongHost(2, 'apiaddicts.org'), wrongHost(3, '*.apiaddicts.org'), wrongHost(4, 'eu-west.fleet.example.com'),
  ]],
  ['a blank regex', { 'host-regex': '  ' }, [
    wrongHost(1, 'telemetry.apiaddicts.org'), wrongHost(2, 'apiaddicts.org'), wrongHost(3, '*.apiaddicts.org'), wrongHost(4, 'eu-west.fleet.example.com'),
  ]],
  ['a regex of another type', { 'host-regex': 7 }, [
    wrongHost(1, 'telemetry.apiaddicts.org'), wrongHost(2, 'apiaddicts.org'), wrongHost(3, '*.apiaddicts.org'), wrongHost(4, 'eu-west.fleet.example.com'),
  ]],
  ['an invalid regex', { 'host-regex': '(apiquality' }, [[[], 'OAR054: Invalid regex "(apiquality" in host-regex.']]],
])('apiq:OAR054 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(expected));
});

test('apiq:OAR054 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test('apq-host-format skips documents without root servers and servers without a url', () => {
  const context = { path: [], rule: { name: 'apiq:OAR054' } };
  expect(hostFormat(undefined, {}, context)).toEqual([]);
  expect(hostFormat({ info: {} }, {}, context)).toEqual([]);
  expect(hostFormat({ openapi: '3.0.3', servers: 'https://api.example.com' }, {}, context)).toEqual([]);
  expect(hostFormat({ openapi: '3.0.3', servers: [null, ['https://api.example.com'], { url: null }] }, undefined, context)).toEqual([]);
  expect(hostFormat({ openapi: '3.0.3', servers: [{ url: ' https://api.example.com ' }, { url: 'http://[2001:db8::1/v1' }] }, undefined, context)).toEqual([
    { message: "OAR054: Hostname api.example.com must be a subdomain of the organization's domain name.", path: ['servers', 0, 'url'] },
    { message: "OAR054: Hostname [2001:db8::1 must be a subdomain of the organization's domain name.", path: ['servers', 1, 'url'] },
  ]);
});

test.each([['3.0.3', 300], ['3.0.3', 3000], ['3.1.0', 300], ['3.1.0', 3000], ['3.2.0', 300], ['3.2.0', 3000]])('apiq:OAR054 on a generated %s document with %i paths', async (version, size) => {
  const expected = Array.from({ length: size / 50 }, (_v, i) => i).filter((i) => i % 7 === 3).map((i) => wrongHost(i, `region${i}.routes.example.com`));
  expect(expected.length).toBeGreaterThan(0);
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
