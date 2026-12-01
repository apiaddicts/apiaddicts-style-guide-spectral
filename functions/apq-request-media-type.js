const VERBS_V2 = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch'];
const VERBS_V3 = VERBS_V2.concat(['trace']);
const VERBS_V32 = VERBS_V3.concat(['query']);

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isDefined = (value) => value !== undefined && value !== null;
const normalize = (value) => String(value).trim().toLowerCase();

const minorVersion = (root) => {
  const match = String(root.openapi).trim().match(/^3\.(\d+)/);
  return match ? Number(match[1]) : 0;
};

const parseExceptions = (value) => new Set(
  (Array.isArray(value) ? value.join(',') : (typeof value === 'string' ? value : ''))
    .split(',')
    .map(normalize)
    .filter((mediaType) => mediaType !== '' && mediaType !== '-')
);

const parseDefault = (value) => (typeof value === 'string' && value.trim() !== '' ? normalize(value) : 'application/json');

/**
 * @param {object} root - The resolved document (given: "$")
 * @param {object} options
 * @param {string} options['default-media-type'] - The media type every request must accept (default application/json).
 * @param {string} options['media-type-exceptions'] - Comma-separated media types accepted instead of the default ("-" = none).
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 * @returns {Array<{message: string, path: Array<string>}>} OpenAPI 3.x: one result per request body of an operation (paths,
 *   webhooks, callbacks, 3.2 query and additionalOperations) whose content has neither the default media type nor an
 *   exception, or has no media type at all. Swagger 2.0: one result per non-empty consumes list (root or operation) without
 *   the default or an exception, and per operation with a body or formData parameter whose consumes (own, or root when it
 *   has none) is missing or empty. Media types are compared case-insensitively.
 */
module.exports = (root, options, context) => {
  if (!isObject(root)) return [];

  const defaultMediaType = parseDefault(options && options['default-media-type']);
  const exceptions = parseExceptions(options && options['media-type-exceptions']);
  const isSupported = (mediaType) => {
    const value = normalize(mediaType);
    return value === defaultMediaType || exceptions.has(value);
  };

  const errors = [];
  const report = (path) => errors.push({ message: context.rule.message, path });

  if (isDefined(root.swagger)) {
    const rootConsumes = Array.isArray(root.consumes) ? root.consumes : undefined;
    const rootDeclaresMediaTypes = isDefined(root.consumes) && !(rootConsumes && rootConsumes.length === 0);
    if (isDefined(root.consumes) && (!rootConsumes || (rootConsumes.length > 0 && !rootConsumes.some(isSupported)))) {
      report(['consumes']);
    }
    if (!isObject(root.paths)) return errors;

    Object.entries(root.paths).forEach(([key, pathItem]) => {
      if (key.startsWith('x-') || !isObject(pathItem)) return;
      const shared = Array.isArray(pathItem.parameters) ? pathItem.parameters : [];
      VERBS_V2.forEach((verb) => {
        const operation = pathItem[verb];
        if (!isObject(operation)) return;
        const path = ['paths', key, verb];
        const own = Array.isArray(operation.parameters) ? operation.parameters : [];
        const hasPayload = shared.concat(own).some((parameter) => isObject(parameter) && (parameter.in === 'body' || parameter.in === 'formData'));
        if (isDefined(operation.consumes)) {
          const consumes = Array.isArray(operation.consumes) ? operation.consumes : undefined;
          const empty = consumes !== undefined && consumes.length === 0;
          if (!consumes || (empty ? hasPayload : !consumes.some(isSupported))) report([...path, 'consumes']);
          return;
        }
        if (hasPayload && !rootDeclaresMediaTypes) report(path);
      });
    });
    return errors;
  }

  if (!isDefined(root.openapi)) return errors;

  const minor = minorVersion(root);
  const verbs = minor >= 2 ? VERBS_V32 : VERBS_V3;
  const ancestors = new Set();

  const checkOperation = (operation, path) => {
    if (!isObject(operation)) return;
    const { requestBody } = operation;
    if (isObject(requestBody) && typeof requestBody.$ref !== 'string') {
      const { content } = requestBody;
      if (!isObject(content)) report([...path, 'requestBody']);
      else if (!Object.keys(content).some(isSupported)) report([...path, 'requestBody', 'content']);
    }
    if (!isObject(operation.callbacks)) return;
    Object.entries(operation.callbacks).forEach(([name, callback]) => {
      if (!isObject(callback) || typeof callback.$ref === 'string') return;
      Object.entries(callback).forEach(([expression, pathItem]) => {
        if (!expression.startsWith('x-')) checkPathItem(pathItem, [...path, 'callbacks', name, expression]);
      });
    });
  };

  const checkPathItem = (pathItem, path) => {
    if (!isObject(pathItem) || ancestors.has(pathItem)) return;
    ancestors.add(pathItem);
    verbs.forEach((verb) => checkOperation(pathItem[verb], [...path, verb]));
    if (verbs === VERBS_V32 && isObject(pathItem.additionalOperations)) {
      Object.entries(pathItem.additionalOperations).forEach(([method, operation]) => {
        checkOperation(operation, [...path, 'additionalOperations', method]);
      });
    }
    ancestors.delete(pathItem);
  };

  (minor >= 1 ? ['paths', 'webhooks'] : ['paths']).forEach((section) => {
    if (!isObject(root[section])) return;
    Object.entries(root[section]).forEach(([key, pathItem]) => {
      if (!key.startsWith('x-')) checkPathItem(pathItem, [section, key]);
    });
  });

  return errors;
};
