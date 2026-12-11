const failParams = require('./fail-params');

const document = JSON.parse(JSON.stringify(failParams));
document.paths['/orders/{orderId}'].put.parameters[0].name = 'traceId';

module.exports = document;
