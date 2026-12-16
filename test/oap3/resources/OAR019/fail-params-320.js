const failParams = require('./fail-params');

const ok = { 200: { description: 'Ok' } };

const document = JSON.parse(JSON.stringify(failParams));
document.openapi = '3.2.0';
document.info.title = 'Retail Catalog API 3.2';
document.paths['/products'].query = { responses: ok };
document.paths['/products'].additionalOperations = { SEARCH: { responses: ok } };
document.paths['/inventory'] = { query: { responses: ok }, additionalOperations: { LIST: { responses: ok } } };

module.exports = document;
