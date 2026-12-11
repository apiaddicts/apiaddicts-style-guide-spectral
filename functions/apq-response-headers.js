const listOption = (raw) => {
  let items = [];
  if (typeof raw === 'string') items = raw.split(',');
  else if (typeof raw === 'number') items = [raw];
  else if (Array.isArray(raw)) items = raw.filter((item) => typeof item === 'string' || typeof item === 'number');
  return [...new Set(items.map((item) => String(item).trim()).filter(Boolean))];
};

/**
 * OAR053 / OAR114: every response of an operation under `paths` must declare the mandatory headers and no header
 * outside the allowed ones. Header names and response codes are compared case-insensitively.
 *
 * @param {object} response the response (`given: "$.paths[*][*].responses[*]"`, 3.2 `additionalOperations` too)
 * @param {object} options every option is a comma-separated list or an array
 * @param {string|string[]} [options['mandatory-headers']] headers every response must declare; blank checks none
 * @param {string|string[]} [options['allowed-headers']] the only headers a response may declare; blank allows any
 * @param {string|string[]} [options['included-response-codes']] codes to check, `*` for all; blank checks all
 * @param {string|string[]} [options['excluded-response-codes']] codes never checked; blank excludes none
 * @param {string|string[]} [options['path-exclusions']] paths skipped together with the paths below them; blank skips none
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (response, options, context) => {
  if (!response || typeof response !== 'object') return [];

  const opts = options || {};
  const [, pathKey, operationKey] = context.path;
  const code = String(context.path[context.path.length - 1]);
  if (typeof pathKey !== 'string' || !pathKey.startsWith('/') || String(operationKey).startsWith('x-') || code.startsWith('x-')) return [];

  if (listOption(opts['path-exclusions']).some((excluded) => pathKey === excluded || pathKey.startsWith(`${excluded}/`))) return [];

  const upperCode = code.toUpperCase();
  if (listOption(opts['excluded-response-codes']).some((excluded) => excluded.toUpperCase() === upperCode)) return [];
  const included = listOption(opts['included-response-codes']);
  if (included.length > 0 && !included.includes('*') && !included.some((item) => item.toUpperCase() === upperCode)) return [];

  const ruleCode = context.rule.name.split(':').pop();
  const headers = response.headers && typeof response.headers === 'object' && !Array.isArray(response.headers) ? Object.keys(response.headers) : [];
  const declared = new Set(headers.map((name) => name.trim().toLowerCase()));
  const results = [];

  const missing = listOption(opts['mandatory-headers']).filter((name) => !declared.has(name.toLowerCase()));
  if (missing.length > 0) {
    results.push({ message: `${ruleCode}: Headers [${missing.join(', ')}] are required`, path: [...context.path] });
  }

  const allowed = new Set(listOption(opts['allowed-headers']).map((name) => name.toLowerCase()));
  if (allowed.size > 0) {
    headers.filter((name) => !allowed.has(name.trim().toLowerCase())).forEach((name) => {
      results.push({ message: `${ruleCode}: Header ${name} is not allowed`, path: [...context.path, 'headers', name] });
    });
  }

  return results;
};
