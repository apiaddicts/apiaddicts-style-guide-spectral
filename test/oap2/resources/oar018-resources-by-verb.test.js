const { linterForRule } = require('../../helpers/utils');

let linter;

const oar018fail = require('./OAR018/fail-example');
const oar018ok = require('./OAR018/ok-example');

const failParams = require('./OAR018/fail-params');
const okParams = require('./OAR018/ok-params');
const failVeryLarge = require('./OAR018/fail-very-large');
const okVeryLarge = require('./OAR018/ok-very-large');

beforeAll(async () => {
  linter = await linterForRule('apiq:OAR018');
  return linter;
});

test('apiq:OAR018 should find errors', () => {
  return linter.run(oar018fail).then((results) => {
    expect(results.length).toBe(2);
  });
});

test('apiq:OAR018 should find no errors', () => {
  return linter.run(oar018ok).then((results) => {
    expect(results.length).toBe(0);
  });
});

const RULE = 'apiq:OAR018';
const sorted = (entries) => [...entries].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
const linters = new Map();
const findings = async (document, functionOptions) => {
  const key = JSON.stringify(functionOptions);
  if (!linters.has(key)) linters.set(key, await linterForRule(RULE, functionOptions === undefined ? {} : { functionOptions }));
  return sorted((await linters.get(key).run(document)).filter((r) => r.code === RULE).map((r) => [r.path.map(String), r.message]));
};
const op = (path, ...operation) => [['paths', path, ...operation], `OAR018: Operation not recommended for resource path: ${path} (${operation[operation.length - 1].toUpperCase()})`];

test.each([
  ['the shipped options', {}, [
    op('/books', 'put'),
    op('/books/{bookId}', 'post'),
    op('/books/{bookId}/copies', 'delete'),
    op('/books/archive', 'get'),
    op('/catalog/sections/shelves', 'get'),
  ], [

  ]],
  ['a blank value', {'allowed-resources-paths':''}, [
    op('/books', 'put'),
    op('/books/{bookId}', 'post'),
    op('/books/{bookId}/copies', 'delete'),
    op('/books/archive', 'get'),
    op('/catalog/sections/shelves', 'get'),
  ], [

  ]],
  ['only separators', {'allowed-resources-paths':' ;\n ; '}, [
    op('/books', 'put'),
    op('/books/{bookId}', 'post'),
    op('/books/{bookId}/copies', 'delete'),
    op('/books/archive', 'get'),
    op('/catalog/sections/shelves', 'get'),
  ], [

  ]],
  ['a list of groups', {'allowed-resources-paths':['get:^/[^/{}]+$','post:^/[^/{}]+$']}, [
    op('/books', 'put'),
    op('/books', 'head'),
    op('/books/{bookId}', 'get'),
    op('/books/{bookId}', 'put'),
    op('/books/{bookId}', 'patch'),
    op('/books/{bookId}', 'delete'),
    op('/books/{bookId}', 'post'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'get'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies', 'delete'),
    op('/books/{bookId}/copies/{copyId}', 'get'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/books/archive', 'get'),
    op('/authors/me', 'get'),
    op('/authors/me', 'patch'),
    op('/authors/me/books/me', 'get'),
    op('/catalog/sections/shelves', 'get'),
  ], [
    op('/books', 'head'),
    op('/books/{bookId}', 'get'),
    op('/books/{bookId}', 'put'),
    op('/books/{bookId}', 'patch'),
    op('/books/{bookId}', 'delete'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'get'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies/{copyId}', 'get'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/authors/me', 'get'),
    op('/authors/me', 'patch'),
    op('/authors/me/books/me', 'get'),
  ]],
  ['several methods and regexes per group', {'allowed-resources-paths':'get,head,options:^/books$,^/books/\\{[^/{}]+\\}$;post,put,patch,delete:^/books/\\{[^/{}]+\\}$'}, [
    op('/books', 'post'),
    op('/books', 'put'),
    op('/books/{bookId}/copies', 'get'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies', 'delete'),
    op('/books/{bookId}/copies/{copyId}', 'get'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/books/archive', 'get'),
    op('/books:search', 'get'),
    op('/authors/me', 'get'),
    op('/authors/me', 'patch'),
    op('/authors/me/books/me', 'get'),
    op('/catalog/sections/shelves', 'get'),
    op('/status', 'get'),
  ], [
    op('/books', 'post'),
    op('/books/{bookId}/copies', 'get'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies/{copyId}', 'get'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/books:search', 'get'),
    op('/authors/me', 'get'),
    op('/authors/me', 'patch'),
    op('/authors/me/books/me', 'get'),
    op('/status', 'get'),
  ]],
  ['a regex that must match the whole path', {'allowed-resources-paths':'get,post:/books'}, [
    op('/books', 'put'),
    op('/books', 'head'),
    op('/books/{bookId}', 'get'),
    op('/books/{bookId}', 'put'),
    op('/books/{bookId}', 'patch'),
    op('/books/{bookId}', 'delete'),
    op('/books/{bookId}', 'post'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'get'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies', 'delete'),
    op('/books/{bookId}/copies/{copyId}', 'get'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/books/archive', 'get'),
    op('/books:search', 'get'),
    op('/authors/me', 'get'),
    op('/authors/me', 'patch'),
    op('/authors/me/books/me', 'get'),
    op('/catalog/sections/shelves', 'get'),
    op('/status', 'get'),
  ], [
    op('/books', 'head'),
    op('/books/{bookId}', 'get'),
    op('/books/{bookId}', 'put'),
    op('/books/{bookId}', 'patch'),
    op('/books/{bookId}', 'delete'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'get'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies/{copyId}', 'get'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/books:search', 'get'),
    op('/authors/me', 'get'),
    op('/authors/me', 'patch'),
    op('/authors/me/books/me', 'get'),
    op('/status', 'get'),
  ]],
  ['methods in another case and padded entries', {'allowed-resources-paths':' GET : ^/books$ ; Post:^/books$ '}, [
    op('/books', 'put'),
    op('/books', 'head'),
    op('/books/{bookId}', 'get'),
    op('/books/{bookId}', 'put'),
    op('/books/{bookId}', 'patch'),
    op('/books/{bookId}', 'delete'),
    op('/books/{bookId}', 'post'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'get'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies', 'delete'),
    op('/books/{bookId}/copies/{copyId}', 'get'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/books/archive', 'get'),
    op('/books:search', 'get'),
    op('/authors/me', 'get'),
    op('/authors/me', 'patch'),
    op('/authors/me/books/me', 'get'),
    op('/catalog/sections/shelves', 'get'),
    op('/status', 'get'),
  ], [
    op('/books', 'head'),
    op('/books/{bookId}', 'get'),
    op('/books/{bookId}', 'put'),
    op('/books/{bookId}', 'patch'),
    op('/books/{bookId}', 'delete'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'get'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies/{copyId}', 'get'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/books:search', 'get'),
    op('/authors/me', 'get'),
    op('/authors/me', 'patch'),
    op('/authors/me/books/me', 'get'),
    op('/status', 'get'),
  ]],
  ['a regex with a colon', {'allowed-resources-paths':'get:^/books:search$'}, [
    op('/books', 'get'),
    op('/books', 'post'),
    op('/books', 'put'),
    op('/books', 'head'),
    op('/books/{bookId}', 'get'),
    op('/books/{bookId}', 'put'),
    op('/books/{bookId}', 'patch'),
    op('/books/{bookId}', 'delete'),
    op('/books/{bookId}', 'post'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'get'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies', 'delete'),
    op('/books/{bookId}/copies/{copyId}', 'get'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/books/archive', 'get'),
    op('/authors/me', 'get'),
    op('/authors/me', 'patch'),
    op('/authors/me/books/me', 'get'),
    op('/catalog/sections/shelves', 'get'),
    op('/status', 'get'),
  ], [
    op('/books', 'get'),
    op('/books', 'post'),
    op('/books', 'head'),
    op('/books/{bookId}', 'get'),
    op('/books/{bookId}', 'put'),
    op('/books/{bookId}', 'patch'),
    op('/books/{bookId}', 'delete'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'get'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies/{copyId}', 'get'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/authors/me', 'get'),
    op('/authors/me', 'patch'),
    op('/authors/me/books/me', 'get'),
    op('/status', 'get'),
  ]],
  ['trace listed', {'allowed-resources-paths':'trace:^/books$;get:.*'}, [
    op('/books', 'post'),
    op('/books', 'put'),
    op('/books', 'head'),
    op('/books/{bookId}', 'put'),
    op('/books/{bookId}', 'patch'),
    op('/books/{bookId}', 'delete'),
    op('/books/{bookId}', 'post'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies', 'delete'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/authors/me', 'patch'),
  ], [
    op('/books', 'post'),
    op('/books', 'head'),
    op('/books/{bookId}', 'put'),
    op('/books/{bookId}', 'patch'),
    op('/books/{bookId}', 'delete'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'post'),
    op('/books/{bookId}/copies/{copyId}', 'put'),
    op('/books/{bookId}/copies/{copyId}/loans/{loanId}', 'delete'),
    op('/books/get', 'post'),
    op('/books/archive', 'post'),
    op('/authors/me', 'patch'),
  ]],
  ['the Sonar default', {'allowed-resources-paths':';get:^\\/[^\\/{}]*$;get:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*$;get:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*$;get:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;get:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;get:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;post:^\\/[^\\/{}]*$;post:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*$;post:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*$;post:^\\/[^\\/{}]*\\/get$;post:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/get$;post:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/get$;post:^\\/[^\\/{}]*\\/delete$;post:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/delete$;post:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/delete$;put:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;put:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;put:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;patch:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;patch:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;patch:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;delete:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;delete:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$;delete:^\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)\\/[^\\/{}]*\\/(\\{[^\\/{}]*\\}|\\bme\\b)$'}, [
    op('/books', 'put'),
    op('/books', 'head'),
    op('/books/{bookId}', 'post'),
    op('/books/{bookId}', 'options'),
    op('/books/{bookId}/copies', 'delete'),
    op('/books/archive', 'post'),
    op('/books/archive', 'get'),
    op('/catalog/sections/shelves', 'get'),
  ], [
    op('/books', 'head'),
    op('/books/{bookId}', 'options'),
    op('/books/archive', 'post'),
  ]],
  ['an entry without colon', {'allowed-resources-paths':'get:^/books$;get'}, [
    [['paths'], "OAR018: Invalid entry \"get\" in allowed-resources-paths. Expected format \"<verbs>:<regexes>\"."],
  ], [
    [['paths'], "OAR018: Invalid entry \"get\" in allowed-resources-paths. Expected format \"<verbs>:<regexes>\"."],
  ]],
  ['an entry without regexes', {'allowed-resources-paths':'get:^/books$;post:'}, [
    [['paths'], "OAR018: Invalid entry \"post:\" in allowed-resources-paths. Expected format \"<verbs>:<regexes>\"."],
  ], [
    [['paths'], "OAR018: Invalid entry \"post:\" in allowed-resources-paths. Expected format \"<verbs>:<regexes>\"."],
  ]],
  ['an invalid regex', {'allowed-resources-paths':'get:^/books($'}, [
    [['paths'], "OAR018: Invalid regex \"^/books($\" in allowed-resources-paths."],
  ], [
    [['paths'], "OAR018: Invalid regex \"^/books($\" in allowed-resources-paths."],
  ]],
])('apiq:OAR018 options: %s', async (_label, functionOptions, fail, ok) => {
  expect(await findings(failParams, functionOptions)).toEqual(sorted(fail));
  expect(await findings(okParams, functionOptions)).toEqual(sorted(ok));
});

test.each([["2.0",300],["2.0",3000]])('apiq:OAR018 on a generated %s document with %i paths', async (version, size) => {
  const expected = Array.from({ length: size }, (_v, i) => i).filter((i) => i % 13 === 6).map((i) => op(`/stores/{storeId}/shelf${i}`, 'put'));
  expect(await findings(failVeryLarge(version, size))).toEqual(sorted(expected));
  expect(await findings(okVeryLarge(version, size))).toEqual([]);
});
