const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isVariable = (segment) => segment.startsWith('{') && segment.endsWith('}');

const wordSet = (raw) => {
  let items = [];
  if (typeof raw === 'string') items = raw.split(',');
  else if (Array.isArray(raw)) items = raw.filter((item) => typeof item === 'string');
  return new Set(items.map((item) => item.trim().toLowerCase()).filter(Boolean));
};

const isWord = (segment, words) => words.has((isVariable(segment) ? segment.slice(1, -1) : segment).toLowerCase());

const reasonFor = (segments, words, ending) => {
  if (ending) {
    const last = segments[segments.length - 1];
    if (isVariable(last)) return `ends in the path parameter '${last}'`;
    return words.has(last.toLowerCase()) ? `ends in '${last}'` : null;
  }
  const found = segments.find((segment) => isWord(segment, words));
  return found === undefined ? null : `contains '${found}'`;
};

/**
 * @param {object} paths the `paths` object (`given: "$.paths"`)
 * @param {object} options
 * @param {string} options.method the operation checked, in lowercase (`get`, `post`, `put`, `patch` or `delete`)
 * @param {string|string[]} [options['words-to-exclude']] comma-separated or array; blank, missing or another type means none
 * @param {boolean|string} [options.ending] check only the last segment and report a path parameter there
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (paths, options, context) => {
  const opts = options || {};
  const method = typeof opts.method === 'string' ? opts.method.trim().toLowerCase() : '';
  if (!method || !isObject(paths)) return [];
  const words = wordSet(opts['words-to-exclude']);
  const ending = opts.ending === true || opts.ending === 'true';
  const ruleCode = context.rule.name.split(':').pop();

  return Object.keys(paths).flatMap((key) => {
    if (key.startsWith('x-') || !isObject(paths[key]) || !isObject(paths[key][method])) return [];
    const segments = key.split('/').filter((segment) => segment.trim() !== '');
    if (segments.length === 0) return [];
    const reason = reasonFor(segments, words, ending);
    if (!reason) return [];
    return [{
      message: `${ruleCode}: ${method.toUpperCase()} request should not be used on the path '${key}' because it ${reason}.`,
      path: [...context.path, key, method],
    }];
  });
};
