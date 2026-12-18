const { refSuffixRule } = require('./ref-suffix.js');

module.exports = refSuffixRule({
  code: 'OAR089',
  label: 'request body',
  defaultSuffix: 'Body',
  versions: ['v3', 'v31', 'v32'],
  operation: (operation, tools) => tools.checkKey(operation, 'requestBody'),
  components: (tools) => tools.each(tools.enter(tools.enter(tools.start, 'components'), 'requestBodies'), tools.any, tools.check),
});
