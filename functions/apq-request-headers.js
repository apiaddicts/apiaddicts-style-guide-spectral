const METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace', 'query'];

const listOption = (raw) => {
  let items = [];
  if (typeof raw === 'string') items = raw.split(',');
  else if (Array.isArray(raw)) items = raw.filter((item) => typeof item === 'string');
  return [...new Set(items.map((item) => item.trim()).filter(Boolean))];
};

const operationsOf = (pathItem) => {
  const operations = METHODS.filter((method) => pathItem[method] && typeof pathItem[method] === 'object').map((method) => [[method], pathItem[method]]);
  const additional = pathItem.additionalOperations;
  if (additional && typeof additional === 'object') {
    Object.entries(additional)
      .filter(([, operation]) => operation && typeof operation === 'object')
      .forEach(([method, operation]) => operations.push([['additionalOperations', method], operation]));
  }
  return operations;
};

/**
 * @param {object} paths the `paths` object (`given: "$.paths"`)
 * @param {object} options every option is a comma-separated list or an array
 * @param {string|string[]} [options['mandatory-headers']] headers every operation must declare as required; blank checks none
 * @param {string|string[]} [options['allowed-headers']] the only headers an operation may declare; blank allows any
 * @param {string|string[]} [options['forbidden-headers']] headers an operation must not declare; blank forbids none
 * @param {string|string[]} [options['path-exclusions']] paths skipped together with the paths below them; blank skips none
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (paths, options, context) => {
  if (!paths || typeof paths !== 'object') return [];

  const opts = options || {};
  const mandatory = listOption(opts['mandatory-headers']);
  const mandatoryKeys = new Set(mandatory.map((name) => name.toLowerCase()));
  const allowed = new Set(listOption(opts['allowed-headers']).map((name) => name.toLowerCase()));
  const forbidden = new Set(listOption(opts['forbidden-headers']).map((name) => name.toLowerCase()));
  const exclusions = listOption(opts['path-exclusions']);
  const ruleCode = context.rule.name.split(':').pop();
  const results = [];

  const checkHeaders = (owner, ownerPath) => {
    const parameters = Array.isArray(owner.parameters) ? owner.parameters : [];
    const names = [];
    parameters.forEach((param, index) => {
      if (!param || typeof param !== 'object' || param.in !== 'header' || typeof param.name !== 'string') return;
      const key = param.name.trim().toLowerCase();
      const namePath = [...ownerPath, 'parameters', index, 'name'];
      names.push(key);
      if (forbidden.has(key) || (allowed.size > 0 && !allowed.has(key))) {
        results.push({ message: `${ruleCode}: Header ${param.name} is not allowed`, path: namePath });
      }
      if (mandatoryKeys.has(key) && param.required !== true) {
        results.push({ message: `${ruleCode}: '${param.name}' header must be required`, path: namePath });
      }
    });
    return names;
  };

  Object.entries(paths).forEach(([pathKey, pathItem]) => {
    if (!pathKey.startsWith('/') || !pathItem || typeof pathItem !== 'object') return;
    if (exclusions.some((excluded) => pathKey === excluded || pathKey.startsWith(`${excluded}/`))) return;

    const pathItemPath = [...context.path, pathKey];
    const pathHeaders = checkHeaders(pathItem, pathItemPath);
    operationsOf(pathItem).forEach(([operationKey, operation]) => {
      const operationPath = [...pathItemPath, ...operationKey];
      const declared = new Set([...pathHeaders, ...checkHeaders(operation, operationPath)]);
      const missing = mandatory.filter((name) => !declared.has(name.toLowerCase()));
      if (missing.length > 0) {
        results.push({ message: `${ruleCode}: Headers [${missing.join(', ')}] are required`, path: operationPath });
      }
    });
  });

  return results;
};
