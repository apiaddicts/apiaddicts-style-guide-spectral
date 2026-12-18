const failParams = require('./fail-params');

const document = JSON.parse(JSON.stringify(failParams));
const complete = document.paths['/status'].get.parameters;
Object.values(document.paths).forEach((item) => {
  item.get.parameters = complete;
});

module.exports = document;
