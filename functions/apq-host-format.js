const { serverTargets } = require('./server-urls.js');

const DEFAULT_HOST_REGEX = '^([a-zA-Z0-9-]+\\.)+apiquality\\.io$';

/**
 * @param {object} document the whole document (`given: "$"`)
 * @param {object} options
 * @param {string} [options['host-regex']] regular expression for the host; blank keeps the default
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (document, options, context) => {
  const targets = serverTargets(document);
  if (targets.length === 0) return [];

  const ruleCode = context.rule.name.split(':').pop();
  const configured = options && typeof options['host-regex'] === 'string' ? options['host-regex'].trim() : '';
  const source = configured === '' ? DEFAULT_HOST_REGEX : configured;
  let regex;
  try {
    regex = new RegExp(`^(?:${source})$`);
  } catch {
    return [{ message: `${ruleCode}: Invalid regex "${source}" in host-regex.`, path: [] }];
  }

  return targets.flatMap(({ host, hostPath }) => {
    if (!host) return [{ message: `${ruleCode}: A hostname must be defined.`, path: hostPath }];
    if (regex.test(host.toLowerCase())) return [];
    return [{ message: `${ruleCode}: Hostname ${host} must be a subdomain of the organization's domain name.`, path: hostPath }];
  });
};
