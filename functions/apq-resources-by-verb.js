const DEFAULT_ALLOWED_RESOURCES_PATHS = [
  'get:^/[^/{}]+$',
  'get:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+$',
  'get:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+$',
  'get:^/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'get:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'get:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'post:^/[^/{}]+$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+$',
  'post:^/[^/{}]+/get$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/get$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/get$',
  'post:^/[^/{}]+/delete$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/delete$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/delete$',
  'put:^/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'put:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'put:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'patch:^/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'patch:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'patch:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'delete:^/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'delete:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'delete:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)$',
  'post:^/[^/{}]+/archive$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/archive$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/archive$',
  'post:^/[^/{}]+/clone$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/clone$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/clone$',
  'post:^/[^/{}]+/restore$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/restore$',
  'post:^/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/(\\{[^/{}]+\\}|me)/[^/{}]+/restore$',
  'head:.*',
  'options:.*',
];
const BASE_METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch'];

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const entriesOf = (raw) => {
  let text = '';
  if (typeof raw === 'string') text = raw;
  else if (Array.isArray(raw)) text = raw.filter((item) => typeof item === 'string').join(';');
  return text.split(/[;\n]/).map((entry) => entry.trim()).filter(Boolean);
};

const valuesOf = (text) => text.split(',').map((value) => value.trim()).filter(Boolean);

const fullMatch = (source) => new RegExp(`^(?:${source})$`);

const parsePatterns = (raw, ruleCode) => {
  const entries = entriesOf(raw);
  return (entries.length > 0 ? entries : DEFAULT_ALLOWED_RESOURCES_PATHS).flatMap((entry) => {
    const separator = entry.indexOf(':');
    const verbs = separator === -1 ? [] : valuesOf(entry.slice(0, separator)).map((verb) => verb.toLowerCase());
    const sources = separator === -1 ? [] : valuesOf(entry.slice(separator + 1));
    if (verbs.length === 0 || sources.length === 0) {
      throw new Error(`${ruleCode}: Invalid entry "${entry}" in allowed-resources-paths. Expected format "<verbs>:<regexes>".`);
    }
    return sources.flatMap((source) => {
      let regex;
      try {
        regex = fullMatch(source);
      } catch {
        throw new Error(`${ruleCode}: Invalid regex "${source}" in allowed-resources-paths.`);
      }
      return verbs.map((verb) => ({ verb, regex }));
    });
  });
};

const operationsOf = (pathItem, document) => {
  const is2 = isObject(document) && document.swagger !== undefined;
  const is32 = isObject(document) && /^3\.2(\.|$)/.test(String(document.openapi));
  const methods = [...BASE_METHODS, ...(is2 ? [] : ['trace']), ...(is32 ? ['query'] : [])];
  const operations = methods.filter((method) => isObject(pathItem[method])).map((method) => [method, [method]]);
  if (is32 && isObject(pathItem.additionalOperations)) {
    Object.entries(pathItem.additionalOperations).filter(([, operation]) => isObject(operation))
      .forEach(([name, operation]) => operations.push([name.toLowerCase(), ['additionalOperations', name]]));
  }
  return operations;
};

/**
 * OAR018: every operation must be on a resource path allowed for its HTTP method.
 *
 * `allowed-resources-paths` lists groups separated by `;` or new lines, each one `<verbs>:<regexes>` with
 * comma-separated methods and regular expressions (Sonar format, e.g. `get,head:^/[^/{}]+$`). A regular expression must
 * match the whole path. get, put, post, delete, options, head and patch are always checked; trace, the OpenAPI 3.2
 * `query` method and `additionalOperations` only when a group lists them.
 *
 * @param {object} paths the `paths` object (`given: "$.paths"`)
 * @param {object} options
 * @param {string|string[]} [options['allowed-resources-paths']] allowed paths by method; blank falls back to the default
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (paths, options, context) => {
  if (!isObject(paths)) return [];

  const ruleCode = context.rule.name.split(':').pop();
  let patterns;
  try {
    patterns = parsePatterns((options || {})['allowed-resources-paths'], ruleCode);
  } catch (error) {
    return [{ message: error.message, path: [...context.path] }];
  }
  const configured = new Set(patterns.map((pattern) => pattern.verb));
  const document = context.document && context.document.data;
  const results = [];

  Object.entries(paths).filter(([key, item]) => key.startsWith('/') && isObject(item)).forEach(([key, item]) => {
    operationsOf(item, document)
      .filter(([method]) => BASE_METHODS.includes(method) || configured.has(method))
      .forEach(([method, operationPath]) => {
        if (patterns.some((pattern) => pattern.verb === method && pattern.regex.test(key))) return;
        results.push({
          message: `${ruleCode}: Operation not recommended for resource path: ${key} (${method.toUpperCase()})`,
          path: [...context.path, key, ...operationPath],
        });
      });
  });

  return results;
};
