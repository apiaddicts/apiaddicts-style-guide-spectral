const DEFAULT_STATUS_ENDPOINT = '/status';
const DEFAULT_METHOD = 'get';

const BASE_METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch'];
const FIXED_METHODS = {
  2: BASE_METHODS,
  3: [...BASE_METHODS, 'trace'],
  3.2: [...BASE_METHODS, 'trace', 'query'],
};

const textOption = (value, fallback) => (typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback);

const specVersion = (document) => {
  if (typeof document.swagger === 'string' || typeof document.swagger === 'number') return 2;
  return /^3\.2(\.|$)/.test(String(document.openapi)) ? 3.2 : 3;
};

const declaresMethod = (pathItem, method, version) => {
  if (!pathItem || typeof pathItem !== 'object') return false;
  if (FIXED_METHODS[version].includes(method)) return Boolean(pathItem[method]) && typeof pathItem[method] === 'object';
  const additional = version === 3.2 ? pathItem.additionalOperations : undefined;
  if (!additional || typeof additional !== 'object') return false;
  return Object.keys(additional).some((name) => name.toLowerCase() === method && additional[name] && typeof additional[name] === 'object');
};

/**
 * OAR030: the configured status endpoint must be declared in `paths` with the configured HTTP method.
 *
 * @param {object} document the whole OpenAPI document (`given: "$"`)
 * @param {object} options
 * @param {string} [options['status-endpoint']] path key to look for, compared exactly after trimming; blank or non-string falls back to `/status`
 * @param {string} [options.method] HTTP method, case-insensitive; blank or non-string falls back to `get`. A method that is not a fixed
 *   field of the document's version is looked up in the OpenAPI 3.2 `additionalOperations`.
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (document, options, context) => {
  if (!document || typeof document !== 'object') return [];

  const opts = options || {};
  const statusEndpoint = textOption(opts['status-endpoint'], DEFAULT_STATUS_ENDPOINT);
  const method = textOption(opts.method, DEFAULT_METHOD).toLowerCase();
  const ruleCode = context.rule.name.split(':').pop();
  const { paths } = document;

  if (!paths || typeof paths !== 'object' || !Object.prototype.hasOwnProperty.call(paths, statusEndpoint)) {
    return [{
      message: `${ruleCode}: The status endpoint '${statusEndpoint}' must be declared.`,
      path: Object.prototype.hasOwnProperty.call(document, 'paths') ? [...context.path, 'paths'] : [...context.path],
    }];
  }

  if (!declaresMethod(paths[statusEndpoint], method, specVersion(document))) {
    return [{
      message: `${ruleCode}: The status endpoint '${statusEndpoint}' must support the '${method.toUpperCase()}' method.`,
      path: [...context.path, 'paths', statusEndpoint],
    }];
  }

  return [];
};
