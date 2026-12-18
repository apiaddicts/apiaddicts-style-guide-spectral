const { serverTargets, basePathParts } = require('./server-urls.js');

const DEFAULT_MAX_PARTS = 2;
const PARTS = [['first-part-values', 0, 'first'], ['second-part-values', 1, 'second']];

const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

const maxPartsOption = (raw) => {
  let text = '';
  if (typeof raw === 'number') text = String(raw);
  else if (typeof raw === 'string') text = raw.trim();
  return /^\d+$/.test(text) ? Number(text) : DEFAULT_MAX_PARTS;
};

const allowedValues = (raw) => {
  let items = [];
  if (typeof raw === 'string') items = raw.split(',');
  else if (Array.isArray(raw)) items = raw.filter((item) => typeof item === 'string');
  const values = [...new Set(items.map((item) => item.trim()).filter(Boolean))];
  return values.length === 0 || values.includes('-') ? null : values;
};

/**
 * @param {object} document the whole document (`given: "$"`)
 * @param {object} options
 * @param {number|string} [options['long-base-path']] maximum number of parts; anything but a whole number keeps 2
 * @param {string|string[]} [options['first-part-values']] allowed first parts, comma-separated or array; blank or `-` allows any
 * @param {string|string[]} [options['second-part-values']] allowed second parts, comma-separated or array; blank or `-` allows any
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (document, options, context) => {
  const opts = options || {};
  const checks = [];
  if (has(opts, 'long-base-path')) {
    const max = maxPartsOption(opts['long-base-path']);
    checks.push((parts) => (parts.length > max ? `The base path must not have more than ${max} ${max === 1 ? 'part' : 'parts'}.` : null));
  }
  PARTS.forEach(([key, index, ordinal]) => {
    const values = has(opts, key) ? allowedValues(opts[key]) : null;
    if (!values) return;
    checks.push((parts) => (index < parts.length && !values.includes(parts[index])
      ? `The ${ordinal} part of the base path '${parts[index]}' is not allowed. Allowed values are: ${values.join(', ')}`
      : null));
  });
  if (checks.length === 0) return [];

  const ruleCode = context.rule.name.split(':').pop();
  return serverTargets(document).flatMap(({ basePath, basePathPath }) => {
    const parts = basePathParts(basePath);
    return checks.map((check) => check(parts)).filter(Boolean).map((error) => ({ message: `${ruleCode}: ${error}`, path: basePathPath }));
  });
};
