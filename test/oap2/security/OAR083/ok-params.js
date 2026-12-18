const failParams = require('./fail-params');

const document = JSON.parse(JSON.stringify(failParams));
document.paths['/examples'].get.parameters[0].name = 'emailDomain';
document.paths['/accounts'].get.parameters[0].name = 'passwordPolicy';
document.paths['/status'].get.parameters[0].name = 'verbose';

module.exports = document;
