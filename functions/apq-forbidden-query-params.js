const { pathsIncludeExclude } = require('./paths-include-exclude.js');

const METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace', 'query'];

const listOption = (raw) => {
  let items = [];
  if (typeof raw === 'string') items = raw.split(',');
  else if (Array.isArray(raw)) items = raw.filter((item) => typeof item === 'string');
  return [...new Set(items.map((item) => item.trim()).filter(Boolean))];
};

/**
 * @param {object} paths the `paths` object (`given: "$.paths"`)
 * @param {object} options
 * @param {string|string[]} [options['forbidden-query-params']] comma-separated list or array; blank forbids none
 * @param {string|string[]} [options.paths] paths to include or exclude (`*` one segment, `**` any); blank lists none
 * @param {string} [options.pathValidationStrategy] `/include` evaluates only the listed paths, otherwise they are excluded
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (paths, options, context) => {
  if (!paths || typeof paths !== 'object') return [];

  const opts = options || {};
  const forbidden = new Set(listOption(opts['forbidden-query-params']).map((name) => name.toLowerCase()));
  if (forbidden.size === 0) return [];

  const { isEvaluatedPath } = pathsIncludeExclude(opts, '');
  const ruleCode = context.rule.name.split(':').pop();
  const results = [];

  const checkParameters = (owner, ownerPath) => {
    if (!owner || typeof owner !== 'object' || !Array.isArray(owner.parameters)) return;
    owner.parameters.forEach((param, index) => {
      if (!param || typeof param !== 'object' || param.in !== 'query' || typeof param.name !== 'string') return;
      if (!forbidden.has(param.name.trim().toLowerCase())) return;
      results.push({ message: `${ruleCode}: The parameter ${param.name} should not pass through this querystring`, path: [...ownerPath, 'parameters', index, 'name'] });
    });
  };

  Object.entries(paths).forEach(([pathKey, pathItem]) => {
    if (!pathKey.startsWith('/') || !pathItem || typeof pathItem !== 'object' || !isEvaluatedPath(pathKey)) return;
    const pathItemPath = [...context.path, pathKey];
    checkParameters(pathItem, pathItemPath);
    METHODS.forEach((method) => checkParameters(pathItem[method], [...pathItemPath, method]));
    const additional = pathItem.additionalOperations;
    if (additional && typeof additional === 'object') {
      Object.entries(additional).forEach(([method, operation]) => checkParameters(operation, [...pathItemPath, 'additionalOperations', method]));
    }
  });

  return results;
};
