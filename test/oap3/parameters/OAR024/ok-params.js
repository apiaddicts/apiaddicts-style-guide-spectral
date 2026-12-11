const failParams = require('./fail-params');

const query = (name) => ({ name, in: 'query', schema: { type: 'integer' } });

const document = JSON.parse(JSON.stringify(failParams));
Object.values(document.paths).forEach((item) => {
  item.get.parameters = [query('$start'), query('$total')];
});

module.exports = document;
