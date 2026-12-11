const DEFAULT_REQUIRED_CODES_BY_RESOURCES_PATHS = [
  'get:^/[^/{}]+$:200|206,400,500,503',
  'get:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+$:200|206,400,500,503,404',
  'get:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+$:200|206,400,500,503,404',
  'get:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,400,404,500,503',
  'get:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,400,404,500,503',
  'get:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,400,404,500,503',
  'post:^/[^/{}]+$:200|201|202,400,415,500,503',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+$:200|201|202,400,415,500,503,404',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+$:200|201|202,400,415,500,503,404',
  'post:^/[^/{}]+/get$:200,404,400,415,500,503',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/get$:200,404,400,415,500,503',
  'post:^/[^/{}]+/delete$:200,404,400,415,500,503',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/delete$:200,404,400,415,500,503',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/get$:200,404,400,415,500,503',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/delete$:200,404,400,415,500,503',
  'put:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,404,400,415,500,503',
  'put:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,404,400,415,500,503',
  'put:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,404,400,415,500,503',
  'delete:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,400,404,500,503',
  'delete:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,400,404,500,503',
  'delete:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,400,404,500,503',
  'patch:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,404,400,415,500,503',
  'patch:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,404,400,415,500,503',
  'patch:^/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)/[^/{}]+/(\\{[^/{}]+\\}|\\bme\\b)$:200,404,400,415,500,503',
];

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const entriesOf = (raw) => {
  let text = '';
  if (typeof raw === 'string') text = raw;
  else if (Array.isArray(raw)) text = raw.filter((item) => typeof item === 'string').join(';');
  return text.split(/[;\n]/).map((entry) => entry.trim()).filter(Boolean);
};

const valuesOf = (text) => text.split(',').map((value) => value.trim()).filter(Boolean);

const fullMatch = (source) => new RegExp(`^(?:${source})$`);

const parseRules = (raw) => {
  const entries = entriesOf(raw);
  return (entries.length > 0 ? entries : DEFAULT_REQUIRED_CODES_BY_RESOURCES_PATHS).flatMap((entry) => {
    const parts = entry.split(':');
    if (parts.length < 3) return [];
    const verbs = valuesOf(parts[0]).map((verb) => verb.toLowerCase());
    const codes = [...new Set(valuesOf(parts[parts.length - 1]))];
    const regexes = valuesOf(parts.slice(1, -1).join(':')).flatMap((source) => {
      try {
        return [fullMatch(source)];
      } catch {
        return [];
      }
    });
    if (codes.length === 0) return [];
    return regexes.flatMap((regex) => verbs.map((verb) => ({ verb, regex, codes })));
  });
};

const isExcluded = (raw, verb, pathKey) => entriesOf(raw).some((entry) => {
  const separator = entry.indexOf(':');
  if (separator === -1 || !valuesOf(entry.slice(0, separator)).some((item) => item.toLowerCase() === verb)) return false;
  return valuesOf(entry.slice(separator + 1)).some((resource) => {
    if (resource === pathKey) return true;
    try {
      return fullMatch(resource).test(pathKey);
    } catch {
      return false;
    }
  });
});

/**
 * OAR039: every operation must define the response codes required for its HTTP method and resource path.
 *
 * `required-codes-by-resources-paths` lists groups separated by `;` or new lines, each one `<verbs>:<regexes>:<codes>`
 * with comma-separated methods, regular expressions and codes, where `a|b` accepts any of the alternatives (Sonar
 * format). The first group whose method and regular expression match the whole path applies; an operation that matches
 * none is not checked. `resources-exclusions` lists `<verbs>:<paths>` groups; a path is excluded when it is equal to
 * the entry or matches it as a whole regular expression.
 *
 * @param {object} operation the operation (`given: "$.paths[*][*]"`, 3.2 `additionalOperations` too)
 * @param {object} options
 * @param {string|string[]} [options['required-codes-by-resources-paths']] required codes by method and path; blank falls back to the default
 * @param {string|string[]} [options['resources-exclusions']] operations not checked; blank excludes none
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (operation, options, context) => {
  if (!isObject(operation) || !isObject(operation.responses)) return [];

  const opts = options || {};
  const [, pathKey, field, name] = context.path;
  const method = field === 'additionalOperations' ? name : field;
  if (typeof pathKey !== 'string' || !pathKey.startsWith('/') || typeof method !== 'string') return [];

  const verb = method.toLowerCase();
  if (isExcluded(opts['resources-exclusions'], verb, pathKey)) return [];

  const rule = parseRules(opts['required-codes-by-resources-paths']).find((item) => item.verb === verb && item.regex.test(pathKey));
  if (!rule) return [];

  const ruleCode = context.rule.name.split(':').pop();
  const defined = new Set(Object.keys(operation.responses).map((code) => code.toUpperCase()));
  return rule.codes
    .map((code) => valuesOf(code.split('|').join(',')))
    .filter((alternatives) => !alternatives.some((code) => defined.has(code.toUpperCase())))
    .map((alternatives) => ({ message: `${ruleCode}: Response code ${alternatives.join(' or ')} must be defined.`, path: [...context.path] }));
};
