const SERVER_URL = /^(?:[^:/?#]*:?\/\/([^/?#]*))?([^?#]*)/;

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const hostOf = (authority) => {
  const host = authority.slice(authority.lastIndexOf('@') + 1);
  if (host.startsWith('[')) return host.slice(0, host.indexOf(']') + 1) || host;
  const port = host.indexOf(':');
  return port === -1 ? host : host.slice(0, port);
};

/**
 * @param {object} document the whole document
 * @returns {{host: string|undefined, hostPath: Array<string|number>, basePath: string, basePathPath: Array<string|number>}[]}
 */
const serverTargets = (document) => {
  if (!isObject(document)) return [];
  if (document.swagger !== undefined) {
    const host = typeof document.host === 'string' ? hostOf(document.host.trim()) : undefined;
    const basePath = typeof document.basePath === 'string' ? document.basePath : '';
    return [{ host, hostPath: host === undefined ? [] : ['host'], basePath, basePathPath: ['basePath'] }];
  }
  if (document.openapi === undefined || !Array.isArray(document.servers)) return [];
  return document.servers.flatMap((server, index) => {
    if (!isObject(server) || typeof server.url !== 'string') return [];
    const [, authority, basePath] = SERVER_URL.exec(server.url.trim());
    const urlPath = ['servers', index, 'url'];
    return [{ host: authority === undefined ? '' : hostOf(authority), hostPath: urlPath, basePath, basePathPath: urlPath }];
  });
};

const basePathParts = (basePath) => basePath.split('/').map((part) => part.trim()).filter(Boolean).reduce((parts, part) => {
  if (part === '..') parts.pop();
  else if (part !== '.') parts.push(part);
  return parts;
}, []);

module.exports = { serverTargets, basePathParts };
