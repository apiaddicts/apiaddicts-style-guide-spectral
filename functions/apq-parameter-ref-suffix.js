const { refSuffixRule } = require('./ref-suffix.js');


module.exports = refSuffixRule({
  code: 'OAR088',
  label: 'parameter',
  defaultSuffix: 'Param',
  pathItem: (owner, tools) => tools.checkList(owner, 'parameters'),
  operation: (operation, tools) => tools.checkList(operation, 'parameters'),
  components: (tools) => {
    const parameters = tools.version === 'v2' ? tools.enter(tools.start, 'parameters') : tools.enter(tools.enter(tools.start, 'components'), 'parameters');
    tools.each(parameters, tools.any, tools.check);
  },
});
