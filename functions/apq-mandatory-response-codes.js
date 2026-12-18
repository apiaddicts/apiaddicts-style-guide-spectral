const { pathsIncludeExclude } = require('./paths-include-exclude.js');

const DEFAULT_PATHS = '/status, /another';
const DEFAULT_CODES = {
  OAR061: '200, 202, 206',
  OAR062: '200, 201, 202, 204, 206',
  OAR063: '200, 202, 204, 206',
  OAR064: '200, 202, 204, 206',
  OAR065: '200, 202, 204',
};

const codeList = (raw) => {
  let items = [];
  if (typeof raw === 'string') items = raw.split(',');
  else if (typeof raw === 'number') items = [raw];
  else if (Array.isArray(raw)) items = raw.filter((item) => typeof item === 'string' || typeof item === 'number');
  return [...new Set(items.map((item) => String(item).trim()).filter(Boolean))];
};

/**
 * OAR061-OAR065: every operation of the rule's method under `paths` must declare at least one of the mandatory response codes.
 *
 * @param {object} operation the operation (`given: "$.paths[*][<method>]"`)
 * @param {object} options
 * @param {string|number|Array<string|number>} [options['mandatory-response-codes']] codes, comma-separated or a list, compared
 *   case-insensitively; blank or of any other type falls back to the rule's default codes
 * @param {string|string[]} [options.paths] paths matched segment by segment (`*` one segment, `**` any); default `/status, /another`
 * @param {string} [options.pathValidationStrategy] `/include` evaluates only the listed paths; anything else (default `/exclude`) skips them
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (operation, options, context) => {
  if (!operation || typeof operation !== 'object') return [];

  const opts = options || {};
  const ruleCode = context.rule.name.split(':').pop();
  let mandatoryCodes = codeList(opts['mandatory-response-codes']);
  if (mandatoryCodes.length === 0) mandatoryCodes = codeList(DEFAULT_CODES[ruleCode]);
  if (mandatoryCodes.length === 0) return [];

  const currentPath = context.path[context.path.length - 2];
  if (typeof currentPath !== 'string' || !currentPath.startsWith('/')) return [];
  const { isEvaluatedPath } = pathsIncludeExclude(opts, DEFAULT_PATHS);
  if (!isEvaluatedPath(currentPath)) return [];

  const message = `${ruleCode}: At least one of these response codes must be defined: ${mandatoryCodes.join(', ')}.`;
  const { responses } = operation;
  if (!responses || typeof responses !== 'object') {
    return [{ message, path: Object.prototype.hasOwnProperty.call(operation, 'responses') ? [...context.path, 'responses'] : [...context.path] }];
  }

  const declared = new Set(Object.keys(responses).map((code) => code.trim().toUpperCase()));
  if (mandatoryCodes.some((code) => declared.has(code.toUpperCase()))) return [];

  return [{ message, path: [...context.path, 'responses'] }];
};
