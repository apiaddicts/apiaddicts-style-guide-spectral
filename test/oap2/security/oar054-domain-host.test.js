const { linterForRule } = require('../../helpers/utils');

const failExample = require('./OAR054/fail-example');
const okExample = require('./OAR054/ok-example');
const failParams = require('./OAR054/fail-params');
const okParams = require('./OAR054/ok-params');
const failVeryLarge = require('./OAR054/fail-very-large');
const okVeryLarge = require('./OAR054/ok-very-large');

const RULE = 'apiq:OAR054';
const SONAR_HOST_REGEX = '^((\\*|[\\w\\d]+(-[\\w\\d]+)*)\\.)*(apiaddicts)(\\.org)$';
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return (await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]);
};
const wrongHost = (host) => [['host'], `OAR054: Hostname ${host} must be a subdomain of the organization's domain name.`];
const noHost = (path) => [path, 'OAR054: A hostname must be defined.'];
const withoutHost = (document) => {
  const copy = { ...document };
  delete copy.host;
  return copy;
};

test('apiq:OAR054 should find errors', async () => {
  expect(await findings(failExample)).toEqual([wrongHost('vehicles.example.com')]);
});

test('apiq:OAR054 should find no errors', async () => {
  expect(await findings(okExample)).toEqual([]);
});

test('apiq:OAR054 should report a Swagger 2.0 document without host on the document', async () => {
  expect(await findings(withoutHost(okExample))).toEqual([noHost([])]);
});

test.each([
  ['an empty host', '', [noHost(['host'])]],
  ['a blank host', '   ', [noHost(['host'])]],
  ['a host of another type', 8443, [noHost([])]],
  ['the domain itself', 'apiquality.io', [wrongHost('apiquality.io')]],
  ['a lookalike with a longer domain', 'api.apiquality.io.attacker.net', [wrongHost('api.apiquality.io.attacker.net')]],
  ['an IPv4 address with port', '192.168.1.10:8080', [wrongHost('192.168.1.10')]],
  ['an IPv6 address with port', '[2001:db8::10]:8080', [wrongHost('[2001:db8::10]')]],
  ['a subdomain in uppercase', 'API.VEHICLES.APIQUALITY.IO', []],
  ['a nested subdomain with hyphens', 'eu-west.api-gw.apiquality.io', []],
])('apiq:OAR054 host: %s', async (_label, host, expected) => {
  expect(await findings({ ...okExample, host })).toEqual(expected);
});

test.each([
  ['the shipped options', undefined, [wrongHost('telemetry.apiaddicts.org')]],
  ['the Sonar default', { 'host-regex': SONAR_HOST_REGEX }, []],
  ['a regex without anchors, which must match the whole host', { 'host-regex': 'apiaddicts\\.org' }, [wrongHost('telemetry.apiaddicts.org')]],
  ['a blank regex', { 'host-regex': '' }, [wrongHost('telemetry.apiaddicts.org')]],
  ['an invalid regex', { 'host-regex': '[a-z' }, [[[], 'OAR054: Invalid regex "[a-z" in host-regex.']]],
])('apiq:OAR054 options: %s', async (_label, functionOptions, expected) => {
  expect(await findings(failParams, functionOptions)).toEqual(expected);
  if (functionOptions && functionOptions['host-regex'] === SONAR_HOST_REGEX) {
    expect(await findings(okParams, functionOptions)).toEqual([wrongHost('eu.telemetry.apiquality.io')]);
  }
});

test('apiq:OAR054 ok params document is compliant with the shipped options', async () => {
  expect(await findings(okParams)).toEqual([]);
});

test.each([300, 3000])('apiq:OAR054 on a generated Swagger 2.0 document with %i paths', async (size) => {
  expect(await findings(failVeryLarge('2.0', size))).toEqual([wrongHost('routes.example.com')]);
  expect(await findings(okVeryLarge('2.0', size))).toEqual([]);
});
