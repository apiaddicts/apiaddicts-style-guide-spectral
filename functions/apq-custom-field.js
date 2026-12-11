const DEFAULT_FIELD_NAME = 'x-custom-example';
const DEFAULT_FIELD_LOCATION = 'path,operation_get,response_200';
const BASE_METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch'];

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const has = (node, field) => isObject(node) && Object.prototype.hasOwnProperty.call(node, field);
const entriesOf = (value) => (isObject(value) ? Object.entries(value) : []);

const locationList = (raw) => {
  let items = [];
  if (typeof raw === 'string') items = raw.split(',');
  else if (Array.isArray(raw)) items = raw.filter((item) => typeof item === 'string');
  const tokens = items.map((item) => item.trim()).filter(Boolean);
  return tokens.length > 0 ? tokens : DEFAULT_FIELD_LOCATION.split(',');
};

const isChainToken = (token) => ['path', 'operation', 'response'].includes(token) || /^(operation|response)_./.test(token);

const operationsOf = (pathItem, document) => {
  const is2 = document.swagger !== undefined;
  const is32 = /^3\.2(\.|$)/.test(String(document.openapi));
  const methods = [...BASE_METHODS, ...(is2 ? [] : ['trace']), ...(is32 ? ['query'] : [])];
  const operations = methods.filter((method) => isObject(pathItem[method])).map((method) => [method, pathItem[method], [method]]);
  if (is32) {
    entriesOf(pathItem.additionalOperations).filter(([, operation]) => isObject(operation))
      .forEach(([name, operation]) => operations.push([name.toLowerCase(), operation, ['additionalOperations', name]]));
  }
  return operations;
};

/**
 * OAR113: the field or extension `fieldName` must be present at the locations listed in `fieldLocation`.
 *
 * Locations `path`, `operation`, `operation_<method>`, `response` and `response_<code>` form a chain under `paths`: the
 * deepest one listed is checked, and the field counts when it is on that node, on a listed ancestor or on the document
 * root. `schema` checks every schema of `components.schemas` / `definitions`, `parameter` every parameter and `header`
 * every response header, each one once. Any other location names a key of the document root: that object, or every
 * object of that list, must have the field; a missing key is reported as not present.
 *
 * @param {object} document the whole document (`given: "$"`)
 * @param {object} options
 * @param {string} [options.fieldName] field or extension name; blank or non-string falls back to `x-custom-example`
 * @param {string|string[]} [options.fieldLocation] comma-separated locations; blank falls back to `path,operation_get,response_200`
 * @param {import('@stoplight/spectral-core').RulesetFunctionContext} context
 */
module.exports = (document, options, context) => {
  if (!isObject(document)) return [];

  const opts = options || {};
  const fieldName = typeof opts.fieldName === 'string' && opts.fieldName.trim() !== '' ? opts.fieldName.trim() : DEFAULT_FIELD_NAME;
  const tokens = locationList(opts.fieldLocation);
  const lowered = tokens.map((token) => token.toLowerCase());
  const ruleCode = context.rule.name.split(':').pop();
  const results = [];
  const missing = (path) => results.push({ message: `${ruleCode}: Field or extension ${fieldName} must be at the assigned location`, path: [...context.path, ...path] });
  const absent = (token) => results.push({ message: `${ruleCode}: The location ${token} is not present.`, path: [...context.path] });

  const pathLevel = lowered.includes('path');
  const allOperations = lowered.includes('operation');
  const methods = lowered.filter((token) => token.startsWith('operation_')).map((token) => token.slice('operation_'.length));
  const allResponses = lowered.includes('response');
  const codes = lowered.filter((token) => token.startsWith('response_')).map((token) => token.slice('response_'.length));
  const operationLevel = allOperations || methods.length > 0;
  const responseLevel = allResponses || codes.length > 0;

  if (pathLevel && !isObject(document.paths) && !has(document, fieldName)) absent('path');
  else if ((pathLevel || operationLevel || responseLevel) && !has(document, fieldName)) {
    entriesOf(document.paths).filter(([key, item]) => key.startsWith('/') && isObject(item)).forEach(([key, item]) => {
      if (pathLevel && has(item, fieldName)) return;
      if (!operationLevel && !responseLevel) {
        missing(['paths', key]);
        return;
      }
      operationsOf(item, document).filter(([method]) => !operationLevel || allOperations || methods.includes(method)).forEach(([, operation, operationPath]) => {
        if (operationLevel && has(operation, fieldName)) return;
        if (!responseLevel) {
          missing(['paths', key, ...operationPath]);
          return;
        }
        entriesOf(operation.responses)
          .filter(([code, response]) => isObject(response) && !code.startsWith('x-') && (allResponses || codes.includes(code.toLowerCase())))
          .forEach(([code, response]) => {
            if (!has(response, fieldName)) missing(['paths', key, ...operationPath, 'responses', code]);
          });
      });
    });
  }

  const components = isObject(document.components) ? document.components : {};
  const operationEntries = () => entriesOf(document.paths).filter(([key, item]) => key.startsWith('/') && isObject(item))
    .flatMap(([key, item]) => operationsOf(item, document).map(([, operation, operationPath]) => [['paths', key, ...operationPath], operation]));
  const responsesOf = (responses, base) => entriesOf(responses).filter(([code, response]) => !code.startsWith('x-') && isObject(response)).map(([code, response]) => [[...base, code], response]);
  const NODES = {
    schema: () => [
      ...entriesOf(components.schemas).map(([name, schema]) => [['components', 'schemas', name], schema]),
      ...entriesOf(document.definitions).map(([name, schema]) => [['definitions', name], schema]),
    ],
    parameter: () => {
      const list = (parameters, base) => (Array.isArray(parameters) ? parameters.map((parameter, index) => [[...base, 'parameters', index], parameter]) : []);
      return [
        ...entriesOf(components.parameters).map(([name, parameter]) => [['components', 'parameters', name], parameter]),
        ...(document.swagger !== undefined ? entriesOf(document.parameters).map(([name, parameter]) => [['parameters', name], parameter]) : []),
        ...entriesOf(document.paths).filter(([key, item]) => key.startsWith('/') && isObject(item)).flatMap(([key, item]) => list(item.parameters, ['paths', key])),
        ...operationEntries().flatMap(([path, operation]) => list(operation.parameters, path)),
      ];
    },
    header: () => {
      const responses = [
        ...responsesOf(components.responses, ['components', 'responses']),
        ...(document.swagger !== undefined ? responsesOf(document.responses, ['responses']) : []),
        ...operationEntries().flatMap(([path, operation]) => responsesOf(operation.responses, [...path, 'responses'])),
      ];
      return [
        ...entriesOf(components.headers).map(([name, header]) => [['components', 'headers', name], header]),
        ...responses.flatMap(([path, response]) => entriesOf(response.headers).map(([name, header]) => [[...path, 'headers', name], header])),
      ];
    },
  };

  tokens.filter((token) => !isChainToken(token.toLowerCase())).forEach((token) => {
    const kind = token.toLowerCase();
    if (NODES[kind]) {
      const seen = new Set();
      NODES[kind]().filter(([, node]) => isObject(node)).forEach(([path, node]) => {
        if (seen.has(node)) return;
        seen.add(node);
        if (!has(node, fieldName)) missing(path);
      });
      return;
    }
    const value = document[token];
    if (value === undefined) absent(token);
    else if (isObject(value)) {
      if (!has(value, fieldName)) missing([token]);
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (isObject(item) && !has(item, fieldName)) missing([token, index]);
      });
    }
  });

  return results;
};
