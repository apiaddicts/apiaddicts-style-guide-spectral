const { refSuffixRule } = require('./ref-suffix.js');

const checkResponse = (response, tools) => {
  tools.check(response);
  if (tools.version === 'v2') tools.checkKey(response, 'schema');
};

module.exports = refSuffixRule({
  code: 'OAR090',
  label: 'response',
  defaultSuffix: 'Response',
  operation: (operation, tools) => tools.each(tools.enter(operation, 'responses'), (code) => !code.startsWith('x-'), (response) => checkResponse(response, tools)),
  components: (tools) => {
    const responses = tools.version === 'v2' ? tools.enter(tools.start, 'responses') : tools.enter(tools.enter(tools.start, 'components'), 'responses');
    tools.each(responses, tools.any, (response) => checkResponse(response, tools));
  },
});
