const { pathsIncludeExclude } = require('./paths-include-exclude.js');

const listOption = (raw) => {
  let items = [];
  if (typeof raw === 'string') items = raw.split(',');
  else if (Array.isArray(raw)) items = raw.filter((item) => typeof item === 'string');
  return [...new Set(items.map((item) => item.trim()).filter(Boolean))];
};

const queryParamNames = (parameters) => (Array.isArray(parameters)
  ? parameters.filter((param) => param && typeof param === 'object' && param.in === 'query' && typeof param.name === 'string').map((param) => param.name.trim())
  : []);

/**
 * @param {object} paths the `paths` object (`given: "$.paths"`)
 * @param {object} options
 * @param {string|string[]} [options['mandatory-query-params']] comma-separated list or array; blank checks none
 * @param {string|string[]} [options.paths] paths to include or exclude (`*` one segment, `**` any); blank lists none
 * @param {string} [options.pathValidationStrategy] `/include` evaluates only the listed paths, otherwise they are excluded
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (paths, options, context) => {
  if (!paths || typeof paths !== 'object') return [];

  const opts = options || {};
  const mandatory = listOption(opts['mandatory-query-params']);
  if (mandatory.length === 0) return [];

  const { isEvaluatedPath } = pathsIncludeExclude(opts, '');
  const ruleCode = context.rule.name.split(':').pop();
  const results = [];

  Object.entries(paths).forEach(([pathKey, pathItem]) => {
    if (!pathKey.startsWith('/') || !pathItem || typeof pathItem !== 'object') return;
    const operation = pathItem.get;
    if (!operation || typeof operation !== 'object' || !isEvaluatedPath(pathKey)) return;

    const defined = new Set([...queryParamNames(pathItem.parameters), ...queryParamNames(operation.parameters)]);
    const missing = mandatory.filter((name) => !defined.has(name));
    if (missing.length === 0) return;

    const target = Array.isArray(operation.parameters) ? ['get', 'parameters'] : ['get'];
    results.push({ message: `${ruleCode}: Query parameters ${missing.join(', ')} must be defined`, path: [...context.path, pathKey, ...target] });
  });

  return results;
};
