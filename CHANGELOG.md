
# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).


## [1.9.2] - 2026-12-22

### Fixed

- OAR022 - The default `paths` is now `/me,/health,/ping,/status` with `pathValidationStrategy` `/exclude`, like OAR019-OAR024, so every paginated collection is checked instead of only the `/examples` paths.
- OAR025 - Same default `paths` and `pathValidationStrategy` as OAR022.
- OAR028 - Same default `paths` and `pathValidationStrategy` as OAR022, for every collection.

## [1.9.1] - 2026-12-18

### Fixed

- OAR018 - The `allowed-resources-paths` option now follows the Sonar format: groups separated by `;` or new lines, each one `<verbs>:<regexes>` with comma-separated methods and regular expressions, and every regular expression must match the whole path. A blank value falls back to the default, which now also allows the `archive`, `clone` and `restore` POST actions. `trace`, the OpenAPI 3.2 `query` method and `additionalOperations` are checked only when a group lists them. An invalid entry or regex is reported instead of breaking the rule.
- OAR019 - The `$select` parameter is now declared with `parameterName`, `paths` (default `/me,/health,/ping,/status`) and `pathValidationStrategy` (`/exclude`), like OAR020-OAR025. The old `parameter-name` option is still accepted.
- OAR019-OAR025 - A query parameter declared at path-item level now counts, and non-path keys under `paths` (such as `x-` extensions) are ignored.
- OAR023 / OAR024 - `$total` and `$start` are now checked by the `apq-collection-query-param-required` function instead of a fixed JSONPath filter, so the `paths` and `pathValidationStrategy` options are applied. Detail endpoints are never checked.
- OAR030 - The `status-endpoint` and `method` options are now applied (blank or non-string values fall back to `/status` and `get`). A method that is not a fixed field of the document's version is looked up in the OpenAPI 3.2 `additionalOperations`. The message now names the endpoint and method.
- OAR033 - Request headers are now checked by the new `apq-request-headers` function with the options `mandatory-headers` (must be declared and marked as required), `allowed-headers`, `forbidden-headers` (default `Accept, Content-Type, Authorization`) and `path-exclusions`. Header names are compared case-insensitively, and path-item parameters, every HTTP method and OpenAPI 3.2 `additionalOperations` are checked.
- OAR039 - The `required-codes-by-resources-paths` option now follows the Sonar format: `<verbs>:<regexes>:<codes>` groups with comma-separated values, where `a|b` accepts any of the alternatives and every regex must match the whole path. A blank value falls back to the default. `resources-exclusions` accepts comma-separated methods and paths, matched literally or as a whole regex. Response codes are compared case-insensitively and OpenAPI 3.2 `additionalOperations` are checked.
- OAR053 / OAR114 - Every option (`mandatory-headers`, `allowed-headers`, `included-response-codes`, `excluded-response-codes`, `path-exclusions`) now accepts a comma-separated list or an array, and header names and response codes are compared case-insensitively. Each header outside `allowed-headers` is reported separately, on the header itself. Responses of OpenAPI 3.2 `additionalOperations` are checked, and `x-` extensions are ignored.
- OAR054 - The host is now checked by the new `apq-host-format` function with the `host-regex` option (default `^([a-zA-Z0-9-]+\.)+apiquality\.io$`), applied to the OpenAPI 2 `host` or to the host of every root server URL.
- OAR061-OAR065 - The `paths` option now matches paths segment by segment (`*` one segment, `**` zero or more), and response codes are compared case-insensitively. `mandatory-response-codes` accepts a comma-separated list or an array, and a blank value falls back to the rule's default codes. The message now lists the expected codes.
- OAR071 - The mandatory query parameters are now set with the `mandatory-query-params` option (default `param1, param2, param3`) and checked by the new `apq-mandatory-query-params` function, with `paths` and `pathValidationStrategy`. Path-item parameters count.
- OAR083 - The forbidden query parameters are now set with the `forbidden-query-params` option (default `email, password`) and checked by the new `apq-forbidden-query-params` function, with `paths` and `pathValidationStrategy`, in every operation and in OpenAPI 3.2 `additionalOperations`.
- OAR089 / OAR090 - The suffix is now set with the `default-suffix` option (`Body` and `Response` by default) and checked by the new `apq-request-body-ref-suffix` and `apq-response-ref-suffix` functions, which share their logic with OAR088. References in operations and in `components` are checked.
- OAR098 / OAR101 / OAR102 - The base path (OpenAPI 2 `basePath` or the path of every root server URL) is now checked by the new `apq-base-path-parts` function. OAR098 applies `long-base-path` (maximum number of parts, default `2`), OAR101 `first-part-values` and OAR102 `second-part-values` (comma-separated or array; blank or `-` allows any).
- OAR103-OAR107 - The words are now set with the `words-to-exclude` option and checked by the new `apq-verb-path-words` function. A path is reported when a segment or path parameter is named like one of the words, instead of when the word appears anywhere in the path. OAR104 checks only the last segment and reports a path parameter there.
- OAR113 - The `fieldName` and `fieldLocation` options now fall back to their defaults when blank. `path`, `operation`, `operation_<method>`, `response` and `response_<code>` form a chain where the field counts on the listed node, a listed ancestor or the document root. New locations: `schema`, `parameter`, `header` and any key of the document root.
- The rules changed above now report their own message (`{{error}}`) and link to their documentation.

## [1.9.0] - 2026-12-03

### Added

- OAR122 - ServersDefined - New rule: the API must define its servers with absolute `http` or `https` URLs, so that gateways, clients and tools know where to send the requests. In OpenAPI 3 the root `servers` must be non-empty, and every server of the root, path items and operations (including OpenAPI 3.2 `query` and `additionalOperations`) must have an absolute `http(s)` URL once its variables are replaced by their `default` values; every variable must have a string `default` and every variable used in a `url` must be declared. Callbacks and webhooks are not evaluated. In OpenAPI 2 `host` must be a host name with optional port, `schemes` must only contain `http`/`https`, and `basePath` must start with `/`. Servers reached through `$ref` are reported once, on the referenced definition. Backed by the new `apq-servers-defined` function.

### Changed

- The default severity of the minor OpenAPI rules is now `warn` instead of `error`: OAR009, OAR011, OAR027, OAR046, OAR047, OAR050, OAR051, OAR076, OAR090, OAR091 and OAR111.

### Fixed

- OAR009 - The default request media type is now checked by the new `apq-request-media-type` function instead of the core `truthy` function on every `content`, so response bodies are no longer flagged. Request bodies (OpenAPI 3) and `consumes` (OpenAPI 2) are checked. New options: `default-media-type` (default `application/json`; a blank or non-string value falls back to it) and `media-type-exceptions` (comma-separated media types accepted instead of the default; default `-`, no exceptions).
- OAR037 - The `formats-allowed` option (comma-separated list of the valid formats, compared case-insensitively) is now applied. Its default keeps the previous formats (`date,date-time,password,byte,binary,email,uuid,uri,hostname,ipv4,ipv6,HEX,HEX(16),json,xml,base64`), and a blank or non-string value falls back to it. The message now lists the configured formats.
- OAR099 - The `api-` prefix is now checked only on the API base path (the Swagger 2.0 `basePath` or the path of each root `servers[*].url`), and path keys are no longer flagged. The prefix must be in the first segment of the base path; scheme, host, port, query and fragment are ignored, relative URLs are evaluated by their path, and a base path without segments is reported. The version segment is no longer required by this rule.

## [1.8.2] - 2026-11-19

### Fixed

- OAR011 - UrlNamingConvention - The naming convention is now checked per literal URL segment, version segments are accepted, and server URLs and the Swagger 2.0 `basePath` are also checked. Path items reached through `$ref` are now evaluated too.
- OAR012 - Names are now checked in every schema (including `$ref` and `allOf`/`oneOf`/`anyOf` compositions), and the configured naming convention is now applied. The option was renamed from `namingConvention` to `naming-convention`, so custom rulesets that set the old name must be updated.
- OAR067 - The rule now uses the new `apq-schema-property-casing` function (option `naming-convention`, default `camelCase`) instead of the core `casing` function. When a property's value is a `$ref`, the issue is reported on the property name. Request body and response schemas are checked in every operation, callback and webhook, as are Swagger 2.0 `in: body` parameters.
- OAR072 - Stack trace properties in non-200 responses are now reported whatever their casing or separators (`stackTrace`, `stack_trace`, `stack-trace`), including schemas reached through `$ref`, in OpenAPI 2 and 3.x. Backed by the new `apq-non-ok-response-stack-trace` function.
- OAR077 - QueryParameterCasing - Digits are now allowed in snake_case query parameters (`page_size2`, `sha256_checksum`), and query parameters in callbacks, webhooks and OpenAPI 3.2 `additionalOperations` are now checked.
- OAR080 - Global and per-operation security requirements must now use only the security schemes defined in `securityDefinitions` (OpenAPI 2) or `components.securitySchemes` (OpenAPI 3). This replaces the previous check against a fixed `apiKey|oauth2` pattern. Backed by the new `apq-security-schemes-defined` function.
- OAR088 - Parameter `$ref`s that do not end with the configured suffix are now reported. The suffix is set with the new `default-suffix` option (default `Param`). Backed by the new `apq-parameter-ref-suffix` function.

## [1.8.0] - 2026-11-04

### Added

- OAR118 - SecurityFlowsAllowed - New rule: `oauth2` security schemes must only declare the flows listed in `allowed-flows` (array or comma-separated list, case-insensitive; default `authorizationCode,clientCredentials`). OpenAPI 2 names are treated as their OpenAPI 3 equivalents (`accessCode` = `authorizationCode`, `application` = `clientCredentials`) and OpenAPI 3.2 `deviceAuthorization` is supported. Backed by the new `apq-security-flows-allowed` function.
- OAR119 - OAuthAuthorizationUrlPattern - New rule: the `authorizationUrl` of every OAuth2 flow must match the configurable regex `pattern` (default: an HTTPS URL on a domain whose path ends in `/authorize`, without query string or fragment; a leading `(?i)` ignores case). Backed by the new `apq-oauth-url-pattern` function.
- OAR120 - OAuthTokenUrlPattern - New rule: the `tokenUrl` of every OAuth2 flow (including OpenAPI 3.2 `deviceAuthorization`) must match the configurable regex `pattern` (default: an HTTPS URL on a domain whose path ends in `/token`). Shares the `apq-oauth-url-pattern` function with OAR119 through its `field` option.
- OAR121 - SecurityTypesAllowed - New rule: security schemes must only use the types listed in `allowed-security-types` (`apiKey`, `http`, `oauth2`, `openIdConnect`, `mutualTLS` or an HTTP scheme such as `basic`/`bearer`/`digest`; default `oauth2,bearer`). An HTTP scheme allows only that scheme of the `http` type, while `http` allows all of them. Backed by the new `apq-security-types-allowed` function.
- OAR118, OAR119, OAR120 and OAR121 all support `paths` (default `/me,/health,/ping,/status`) and `pathValidationStrategy` (`/exclude` by default, or `/include`). A scheme counts as applied by an operation through the operation's `security` or, if the operation has none, the root `security`. With `/exclude` a scheme is skipped only when every operation that applies it is under a listed path. Schemes reached through `$ref` are reported once, on the referenced definition.

### Changed

- OAR075 - Renamed to StringParameterSchemaIntegrity, and its function `apq-string-parameter-integrity` renamed to `apq-string-parameter-schema-integrity`. Custom rulesets that reference the old function name must be updated. The description and message now refer to "string parameter schemas".

## [1.7.0] - 2026-10-26

### Added

- OAR038 - StandardCreateResponseCheck - New `allowed-properties` and `required-properties` options (array or comma-separated list) for the top-level properties of the POST 201 schema, defaulting to `[data-property, error]` and no required names, plus `paths`/`pathValidationStrategy`.
- OAR034 - StandardPagedResponseSchema - New `paths` option (comma-separated patterns matched segment by segment, `*` one segment and `**` zero or more; default `/status,/health,/ping,**/me`) and `pathValidationStrategy` (`/exclude` by default, or `/include`). Nested paging such as `result.pagination` is now supported by setting `pagingPropertyName` to `result` and nesting the paging structure in `paging-schema`.

### Changed

- OAR034 - StandardPagedResponseSchema - Collections are now detected by path instead of by array properties such as `data`/`items`/`results`: GET responses with a 2xx/`2XX` status (except 204) are evaluated unless the last path segment starts with a path parameter (`/users/{id}`, `/files/{name}.json` and `/users/{id}:activate` are skipped). Only JSON media types are evaluated (`application/json`, `+json`, `*/*`, `application/*`); in Swagger 2.0 they come from the operation or root `produces`, and a response without `produces` is treated as JSON. An evaluated response with no schema, empty `content` or a top-level array schema is now reported.

## [1.6.1] - 2026-10-13

### Fixed

- OAR034 - StandardPagedResponseSchema - No longer flags single resources with inner arrays: only GET collection responses must declare the paging block, now validated against the full `paging-schema` option.

## [1.6.0] - 2026-09-28

### Added

- OAR117 - ForbiddenTitlePattern - New rule: `info.title` must not match the configurable regex `forbidden-pattern` (default `(?!)`, an expression that matches nothing, so the rule forbids nothing until it is configured); unanchored match, backed by the new `apq-forbidden-title-pattern` function.

### Changed

- OAR075 - String parameters whose `format` already fully constrains the value (`date`, `date-time`, `uuid`, `ipv4`, `ipv6`, case-insensitive) are now exempt from requiring `minLength`/`maxLength`/`pattern`/`enum`. The exemption list is fixed and independent of the `parameter_integrity` property. `given` also broadened to cover `additionalOperations` and `webhooks` parameters.

### Fixed

- OAR048 - Removed the `formats: [oas2]` restriction, so the rule is evaluated on every document regardless of its detected format.
- OAR089 - Added `resolved: false` so `$..requestBody.$ref` matches the raw `$ref` value instead of the already resolved request body.
- OAR027 - PostResponseLocationHeaderCheck - Rewritten as `apq-post-201-location-header`: now reads `headers.Location.type` (OAS2) or `headers.Location.schema.type` (OAS3+) depending on version, instead of always the OAS3 path, and also recognizes a lowercase `location` header key.
- OAR049 - NoContentIn204Check - Rewritten as `apq-response-no-content`: now checks `schema` (OAS2) or `content` (OAS3/3.1/3.2) depending on document version instead of always `content`, same fix pattern as OAR045.
- OAR038 - StandardCreateResponseCheck - `apq-valid-response-schema` now resolves the response schema directly (per media type, merging `allOf` recursively) instead of matching `.schema.properties` via JSONPath, so a missing schema, an empty `properties`, or `data`/`error` composed via `allOf`/`$ref` are now correctly flagged.
- OAR045 - ResponseSchema - Fixed to check `schema` (OAS2) or `content` (OAS3/3.1/3.2) instead of always `content`, which made it fire on every non-204 response of any Swagger 2.0 document. New `apq-response-content-required` function; also fixes the `{{property}}` placeholder, which showed "content" instead of the status code.
- OAR047 - TagsRequired - Rewritten as `apq-tags-consistency`: now also flags duplicate tag names and tags used by an operation/webhook but not declared in the top-level `tags` array.
- OAR051 - SummaryDescriptionSimilarity - `message` changed to `{{error}}` so the function's own `"(NN% similar)"` suffix is no longer silently discarded in favor of the rule's static message. Also fixed `options.threshold || 0.6`, which silently ignored an explicit `threshold: 0`.
- OAR069 - PathParameterQueryConflict - Now also checks `path`/`query` parameters shared at the path-item level, not just per-operation ones.
- OAR077 - QueryParameterCasing - `given` broadened to also cover path-item-level shared query parameters.
- OAR079 - PathParameter404 - Fixed a dead path-item lookup (`context.path` holds JSONPath key strings, not document objects) that silently skipped shared path-item parameters.
- OAR081 - PasswordFormat - Added a `typeIncludes` helper so the OpenAPI 3.1/3.2 nullable array-form type (`type: ['string', 'null']`) is recognized, matching the equivalent fix already applied to OAR031.
- OAR084 - ForbiddenQueryFormats - Same path-item-level shared-parameter fix as OAR069/OAR077.
- OAR041 - UndefinedAuthTypeForWso2Scope - Rewritten as `apq-wso2-auth-type-required`: was checking the misspelled `x-aut-type` field, only on `get` operations, with no condition on `x-scope` being present. Now checks the real `x-auth-type` field, on every operation/verb across all versions, only when `x-scope` is actually declared.
- OAR043 - ParsingError - Fixed the `type` check to support OpenAPI 3.1/3.2 array-form types (`type: [string, "null"]`), which previously always false-positived. Also narrowed the rule to match Sonar's actual (looser) grammar for 3.1/3.2 and fixed duplicate reporting on `$ref`'d parameters.
- OAR026 - TotalParameterDefaultValue - Fixed to read `default` (OAS2) or `schema.default` (OAS3+) depending on document version, instead of always the OAS3 path - silently never fired on Swagger 2.0 before.
- OAR031 - Examples - Added a `typeIncludes` helper so nullable array-form types (`['object','null']`/`['array','null']`) are recursed into instead of treated as leaves. Also exempted Swagger 2.0 non-`body` parameters from the parameter-level check (that field doesn't exist there).
- OAR005 - UndefinedWso2ScopeUse - Rewritten as `apq-wso2-scope-defined`: now resolves valid scopes from the document's own `x-wso2-security` catalog (following `$ref`s) instead of a hardcoded `read`/`write` list, and covers every operation surface across all OpenAPI versions.
- OAR007 - UndefinedResponseMediaType - Rewritten as `apq-undefined-response-media-type`: now checks `produces` (OAS2, `post`/`put`/`patch` only) or `content` (OAS3+, including `webhooks`) depending on version, instead of a single `content`/`truthy` check that flagged every Swagger 2.0 response.
- OAR010 - DefaultResponseMediaType - `apq-response-media-type` no longer hardcodes `application/json`; added `default-media-type`/`media-type-exceptions` options, and fixed the Swagger 2.0 branch to only check `post`/`put`/`patch` operations.

### Removed

- Removed `spectral:oas` and `spectral:asyncapi` from the ruleset `extends`, so only the `apiq:` rules are applied and Spectral's built-in OpenAPI/AsyncAPI rules no longer add results on top of them.

## [1.6.0-beta.3] - 2026-09-24

### Added

- OAR117 - ForbiddenTitlePattern - New rule: `info.title` must not match the configurable regex `forbidden-pattern` (default `(?!)`, an expression that matches nothing, so the rule forbids nothing until it is configured); unanchored match, backed by the new `apq-forbidden-title-pattern` function.

## [1.6.0-beta.2] - 2026-09-23

### Changed

- OAR075 - String parameters whose `format` already fully constrains the value (`date`, `date-time`, `uuid`, `ipv4`, `ipv6`, case-insensitive) are now exempt from requiring `minLength`/`maxLength`/`pattern`/`enum`. The exemption list is fixed and independent of the `parameter_integrity` property. `given` also broadened to cover `additionalOperations` and `webhooks` parameters.

### Removed

- Removed `spectral:oas` and `spectral:asyncapi` from the ruleset `extends`, so only the `apiq:` rules are applied and Spectral's built-in OpenAPI/AsyncAPI rules no longer add results on top of them.

### Fixed

- OAR048 - Removed the `formats: [oas2]` restriction, so the rule is evaluated on every document regardless of its detected format.
- OAR089 - Added `resolved: false` so `$..requestBody.$ref` matches the raw `$ref` value instead of the already resolved request body.

## [1.6.0-beta.1] - 2026-09-11

### Fixed

- OAR027 - PostResponseLocationHeaderCheck - Rewritten as `apq-post-201-location-header`: now reads `headers.Location.type` (OAS2) or `headers.Location.schema.type` (OAS3+) depending on version, instead of always the OAS3 path, and also recognizes a lowercase `location` header key.
- OAR049 - NoContentIn204Check - Rewritten as `apq-response-no-content`: now checks `schema` (OAS2) or `content` (OAS3/3.1/3.2) depending on document version instead of always `content`, same fix pattern as OAR045.
- OAR038 - StandardCreateResponseCheck - `apq-valid-response-schema` now resolves the response schema directly (per media type, merging `allOf` recursively) instead of matching `.schema.properties` via JSONPath, so a missing schema, an empty `properties`, or `data`/`error` composed via `allOf`/`$ref` are now correctly flagged.
- OAR045 - ResponseSchema - Fixed to check `schema` (OAS2) or `content` (OAS3/3.1/3.2) instead of always `content`, which made it fire on every non-204 response of any Swagger 2.0 document. New `apq-response-content-required` function; also fixes the `{{property}}` placeholder, which showed "content" instead of the status code.
- OAR047 - TagsRequired - Rewritten as `apq-tags-consistency`: now also flags duplicate tag names and tags used by an operation/webhook but not declared in the top-level `tags` array.
- OAR051 - SummaryDescriptionSimilarity - `message` changed to `{{error}}` so the function's own `"(NN% similar)"` suffix is no longer silently discarded in favor of the rule's static message. Also fixed `options.threshold || 0.6`, which silently ignored an explicit `threshold: 0`.
- OAR069 - PathParameterQueryConflict - Now also checks `path`/`query` parameters shared at the path-item level, not just per-operation ones.
- OAR077 - QueryParameterCasing - `given` broadened to also cover path-item-level shared query parameters.
- OAR079 - PathParameter404 - Fixed a dead path-item lookup (`context.path` holds JSONPath key strings, not document objects) that silently skipped shared path-item parameters.
- OAR081 - PasswordFormat - Added a `typeIncludes` helper so the OpenAPI 3.1/3.2 nullable array-form type (`type: ['string', 'null']`) is recognized, matching the equivalent fix already applied to OAR031.
- OAR084 - ForbiddenQueryFormats - Same path-item-level shared-parameter fix as OAR069/OAR077.
- OAR041 - UndefinedAuthTypeForWso2Scope - Rewritten as `apq-wso2-auth-type-required`: was checking the misspelled `x-aut-type` field, only on `get` operations, with no condition on `x-scope` being present. Now checks the real `x-auth-type` field, on every operation/verb across all versions, only when `x-scope` is actually declared.
- OAR043 - ParsingError - Fixed the `type` check to support OpenAPI 3.1/3.2 array-form types (`type: [string, "null"]`), which previously always false-positived. Also narrowed the rule to match Sonar's actual (looser) grammar for 3.1/3.2 and fixed duplicate reporting on `$ref`'d parameters.
- OAR026 - TotalParameterDefaultValue - Fixed to read `default` (OAS2) or `schema.default` (OAS3+) depending on document version, instead of always the OAS3 path - silently never fired on Swagger 2.0 before.
- OAR031 - Examples - Added a `typeIncludes` helper so nullable array-form types (`['object','null']`/`['array','null']`) are recursed into instead of treated as leaves. Also exempted Swagger 2.0 non-`body` parameters from the parameter-level check (that field doesn't exist there).
- OAR005 - UndefinedWso2ScopeUse - Rewritten as `apq-wso2-scope-defined`: now resolves valid scopes from the document's own `x-wso2-security` catalog (following `$ref`s) instead of a hardcoded `read`/`write` list, and covers every operation surface across all OpenAPI versions.
- OAR007 - UndefinedResponseMediaType - Rewritten as `apq-undefined-response-media-type`: now checks `produces` (OAS2, `post`/`put`/`patch` only) or `content` (OAS3+, including `webhooks`) depending on version, instead of a single `content`/`truthy` check that flagged every Swagger 2.0 response.
- OAR010 - DefaultResponseMediaType - `apq-response-media-type` no longer hardcodes `application/json`; added `default-media-type`/`media-type-exceptions` options, and fixed the Swagger 2.0 branch to only check `post`/`put`/`patch` operations.

## [1.5.0] - 2026-09-10

### Added

- OAR060 - `path-exclusions` (default `/status`), a comma-separated list of exact, case-sensitive paths the rule must not fire on. Backed by the new `apq-query-params-optional` function; the rule now also covers path-item-level parameters, every HTTP verb, and shared parameter definitions.
- OAR116 - PathPattern - New rule: every API path must match a configurable regex `pattern` (default `^/`, i.e. must start with "/"); unanchored match, dynamic message showing the configured pattern.

### Fixed

- OAR002 - Rewrote to validate the full `x-wso2-scopes` definition (null/empty container and missing/null/blank or empty-array/object `name`/`key`/`roles`) via new `apq-wso2-scopes-valid`.

### Changed

- OAR085 - Accept `3.0.4`, `3.1.1`, `3.1.2` in the default valid-versions.
- OAR037 - Accept array-form `type`; broadened `given`, string-type check moved into the function.
- OAR082 - Accept array-form `type`; accept `contentEncoding`/`contentMediaType` as byte/binary.
- OAR016 / OAR052 / OAR075 / OAR076 - Broadened `given` to also match array-form `type`.
- OAR074 - Broadened `given` and updated `apq-numeric-parameter-integrity` to handle array-form `type`.
- OAR115 - `apq-required-fields-exist` accepts array-form `object` type.
- OAR070 - Replaced the `pattern`-on-`schema.type` check with a new `apq-numeric-path-param`.
- OAR016 / OAR052 / OAR076 - Replaced the core `schema`/`truthy` functions with `apq-numeric-invalid-format`, `apq-numeric-missing-format` and `apq-numeric-well-defined-format` respectively; `given` broadened to `$..[?(@ && @.type)]` (`resolved: false`) so array-form `type` and shared/`$ref`-ed schemas are covered consistently, matching the equivalent Sonar checks.
- OAR029 - StandardResponseSchema - Replaced the core `schema` function (validating a fixed `components.schemas.errorResponse` shape) with `apq-standard-response-schema`, driven by `given: $.paths` and configurable `response-schema`/`path-exclusions` functionOptions; now validates the actual response bodies per path instead of a single shared schema object.
- OAR075 - StringParameterIntegrity - Replaced the core `schema` function with `apq-string-parameter-integrity` (configurable `parameter_integrity` option, default `minLength,maxLength,pattern,enum`); `given` now covers parameters at the operation, path-item, `components/parameters` and root `parameters` levels, not just path-level `string` parameters on explicit verbs.
- OAR108 - Replaced a hardcoded `schema` check (fixed `id`/`nombre` example shape on a single `/item` path) with `apq-example-schema-types`, now validating example/schema type consistency across every path and response.
- OAR115 - `given` broadened from `$.components.schemas[*]` / `$.definitions[*]` to `$..[?(@ && @.required)]`, so `apq-required-fields-exist` also covers inline and nested schemas, not just top-level component/definition schemas.
- OAR008 - AllowedHttpVerb - Switched from a hardcoded `given`/`falsy` check on `head`/`options`/`trace` to a new `apq-allowed-http-verbs` function with a configurable `allowed-verbs` option (default `get,post,put,delete,patch`).
- OAR010 - DefaultResponseMediaType - `apq-response-media-type` no longer hardcodes `application/json`; added configurable `default-media-type`/`media-type-exceptions` options.
- OAR011 - UrlNamingConvention - Switched from the core `pattern` function to a new `apq-url-naming-convention` function supporting `snake_case`/`kebab-case`/`camelCase`/`UpperCamelCase` via a configurable `naming-convention` option, matching the Sonar parameter name and porting its regex definitions verbatim.
- OAR017 - ResourcePath - Renamed the `except` functionOption (array) to `exclude_patterns` (comma-separated string) on the same `apq-alternate-paths` function; logic unchanged.
- OAR028 - FilterParameter - Switched from `apq-has-filter-query-param` to the shared `apq-collection-query-param-required` function, with configurable `parameterName`/`paths`/`pathValidationStrategy`; default `paths` changed to `/examples` (`/include`).
- OAR032 - AmbiguousElementsPath - Renamed the `ambiguous-words` functionOption to `ambiguous-names`, also fixed the match itself from a case-insensitive substring check to an exact, case-sensitive whole-segment match (e.g. `/myresources` no longer flagged just for containing "resources"), and updated the default word list to `elementos,instancias,recursos,valores,terminos,objetos,articulos,elements,instances,resources,values,terms,objects,items`.
- OAR061/062/063/064/065 - Get/Post/Put/Patch/DeleteMethod - Switched from a hardcoded `schema`/`oneOf` check to a new shared `apq-mandatory-response-codes` function, with configurable `mandatory-response-codes`/`paths`/`pathValidationStrategy`. Also fixes a real bug in the old `oneOf` schema: an operation declaring more than one mandatory code at once matched more than one `oneOf` branch and was incorrectly flagged. Default `paths` corrected to `/status, /another` (was only excluding `/status`).
- OAR073 - RateLimit - Switched from a hardcoded `given`/`truthy` (field `429`) check to a new `apq-rate-limit-response` function, with configurable `paths`/`pathValidationStrategy`; default unchanged (`/status, /health, /health-check, /ping, /liveness, /readiness`, `/exclude`).
- OAR079 - PathParameter404 - `apq-require-response-on-path-params` now also accepts `paths`/`pathValidationStrategy` (default `/status`, `/exclude`). Also removed the `response` functionOption (previously configurable, defaulted to `"404"`) since Sonar's `OAR079PathParameter404Check` has no matching rule property — it hardcodes `"404"` in code; the function now does the same, keeping only `paths`/`pathValidationStrategy` to match Sonar's 2 rule properties exactly.
- OAR084 - ForbiddenQueryFormats - Switched from the core `pattern` function to a new `apq-forbidden-query-format` function with configurable `forbidden-query-formats`/`paths`/`pathValidationStrategy`. Fixes a real bug: the old fixed field didn't work against OpenAPI 2.0.


## [1.5.0-beta.4] - 2026-09-09

### Changed

- OAR008 - AllowedHttpVerb - Switched from a hardcoded `given`/`falsy` check on `head`/`options`/`trace` to a new `apq-allowed-http-verbs` function with a configurable `allowed-verbs` option (default `get,post,put,delete,patch`).
- OAR010 - DefaultResponseMediaType - `apq-response-media-type` no longer hardcodes `application/json`; added configurable `default-media-type`/`media-type-exceptions` options.
- OAR011 - UrlNamingConvention - Switched from the core `pattern` function to a new `apq-url-naming-convention` function supporting `snake_case`/`kebab-case`/`camelCase`/`UpperCamelCase` via a configurable `naming-convention` option, matching the Sonar parameter name and porting its regex definitions verbatim.
- OAR017 - ResourcePath - Renamed the `except` functionOption (array) to `exclude_patterns``apq-alternate-paths` logic unchanged.
- OAR028 - FilterParameter - Switched from `apq-has-filter-query-param` to the shared `apq-collection-query-param-required` function, with configurable `parameterName`/`paths`/`pathValidationStrategy`; default `paths` changed to `/examples` (`/include`).
- OAR032 - AmbiguousElementsPath - Renamed the `ambiguous-words` functionOption to `ambiguous-names`, also fixed the match itself from a case-insensitive substring check to an exact, case-sensitive whole-segment match (e.g. `/myresources` no longer flagged just for containing "resources"), and updated the default word list to `elementos,instancias,recursos,valores,terminos,objetos,articulos`.
- OAR061/062/063/064/065 - Get/Post/Put/Patch/DeleteMethod - Switched from a hardcoded `schema`/`oneOf` check to a new shared `apq-mandatory-response-codes` function, with configurable `mandatory-response-codes`/`paths`/`pathValidationStrategy`. Also fixes a real bug in the old `oneOf` schema: an operation declaring more than one mandatory code at once matched more than one `oneOf` branch and was incorrectly flagged. Default `paths` corrected to `/status, /another` (was only excluding `/status`).
- OAR073 - RateLimit - Switched from a hardcoded `given`/`truthy` (field `429`) check to a new `apq-rate-limit-response` function, with configurable `paths`/`pathValidationStrategy`; default unchanged (`/status, /health, /health-check, /ping, /liveness, /readiness`, `/exclude`).
- OAR079 - PathParameter404 - `apq-require-response-on-path-params` now also accepts `paths`/`pathValidationStrategy` (default `/status`, `/exclude`). Also removed the `response` functionOption (previously configurable, defaulted to `"404"`) since Sonar's `OAR079PathParameter404Check` has no matching rule property — it hardcodes `"404"` in code; the function now does the same, keeping only `paths`/`pathValidationStrategy` to match Sonar's 2 rule properties exactly.
- OAR084 - ForbiddenQueryFormats - Switched from the core `pattern` function to a new `apq-forbidden-query-format` function with configurable `forbidden-query-formats`/`paths`/`pathValidationStrategy`. Fixes a real bug: the old fixed field didn't work against OpenAPI 2.0.


## [1.5.0-beta.3] - 2026-09-04

### Changed

- OAR016 / OAR052 / OAR076 - Replaced the core `schema`/`truthy` functions with `apq-numeric-invalid-format`, `apq-numeric-missing-format` and `apq-numeric-well-defined-format` respectively; `given` broadened to `$..[?(@ && @.type)]` (`resolved: false`) so array-form `type` and shared/`$ref`-ed schemas are covered consistently, matching the equivalent Sonar checks.
- OAR029 - StandardResponseSchema - Replaced the core `schema` function (validating a fixed `components.schemas.errorResponse` shape) with `apq-standard-response-schema`, driven by `given: $.paths` and configurable `response-schema`/`path-exclusions` functionOptions; now validates the actual response bodies per path instead of a single shared schema object.
- OAR075 - StringParameterIntegrity - Replaced the core `schema` function with `apq-string-parameter-integrity` (configurable `parameter_integrity` option, default `minLength,maxLength,pattern,enum`); `given` now covers parameters at the operation, path-item, `components/parameters` and root `parameters` levels, not just path-level `string` parameters on explicit verbs.
- OAR108 - Replaced a hardcoded `schema` check (fixed `id`/`nombre` example shape on a single `/item` path) with `apq-example-schema-types`, now validating example/schema type consistency across every path and response.
- OAR115 - `given` broadened from `$.components.schemas[*]` / `$.definitions[*]` to `$..[?(@ && @.required)]`, so `apq-required-fields-exist` also covers inline and nested schemas, not just top-level component/definition schemas.

## [1.5.0-beta.2] - 2026-09-02

### Added

- OAR060 - `path-exclusions` (default `/status`), a comma-separated list of exact, case-sensitive paths the rule must not fire on. Backed by the new `apq-query-params-optional` function; the rule now also covers path-item-level parameters, every HTTP verb, and shared parameter definitions.
- OAR116 - PathPattern - New rule: every API path must match a configurable regex `pattern` (default `^/`, i.e. must start with "/"); unanchored match, dynamic message showing the configured pattern.


## [1.5.0-beta.1] - 2026-08-25

### Fixed

- OAR002 - Rewrote to validate the full `x-wso2-scopes` definition (null/empty container and missing/null/blank or empty-array/object `name`/`key`/`roles`) via new `apq-wso2-scopes-valid`.

### Changed

- OAR085 - Accept `3.0.4`, `3.1.1`, `3.1.2` in the default valid-versions.
- OAR037 - Accept array-form `type`; broadened `given`, string-type check moved into the function.
- OAR082 - Accept array-form `type`; accept `contentEncoding`/`contentMediaType` as byte/binary.
- OAR016 / OAR052 / OAR075 / OAR076 - Broadened `given` to also match array-form `type`.
- OAR074 - Broadened `given` and updated `apq-numeric-parameter-integrity` to handle array-form `type`.
- OAR115 - `apq-required-fields-exist` accepts array-form `object` type.
- OAR070 - Replaced the `pattern`-on-`schema.type` check with a new `apq-numeric-path-param`.


## [1.4.1] - 2026-08-25

### Added

- OAR081 - Test coverage pinning the current behavior: only string-typed `password` fields are validated; a non-string `password` (e.g. `type: integer`) is intentionally out of scope.

### Fixed

- OAR035 - Honor an operation-level `security: []` explicit opt-out: the operation is unsecured, so no 401 is required even when document-level security is defined.
- OAR096 - Same `security: []` opt-out fix (shared `apq-security-required-response` function): no 403 required for opted-out operations.
- OAR035 - `apq-spectral.json` now uses the `apq-security-required-response` function; it still used the core `truthy` over `$.paths[*][*].responses`, requiring a 401 on every operation regardless of whether security was defined.
- OAR069 - Now raises one issue per offending `path`/`query` parameter, anchored to the parameter, instead of a single issue per operation on the `responses` line; `description`/`message` updated to reference the required Bad Request (400) response.
- OAR096 - The 403 requirement is now conditional on security; it previously used the core `truthy` and flagged every operation missing a 403. Reuses `apq-security-required-response` with a `response-code: "403"` option.
- OAR081 - `apq-spectral.json` now uses the `apq-password-format` function over `$..properties`; it carried a stale, incorrect definition (built-in `pattern` over `$..properties[?(@.type == 'string' && @.format == 'number')]`).
- `apq-binary-format-check` (OAR082) - Guard against a null-valued property schema (e.g. `product: null`) before reading `.type`.
- `apq-spectral.json` - Registered `apq-security-required-response`, `apq-path-param-query-conflict` and `apq-password-format` in the `functions` array (referenced by rules but not registered).
- OAR044 - MediaType - Media type parameters now follow RFC 9110 (charset without space, other parameter names, multiple parameters); type/subtype can no longer start with `.`. Synced `apq-spectral.json` with `apq-spectral.yaml` and added the missing `oar044-media-type.test.js` test.
- OAR074 - NumericParameterIntegrity - Spectral's `anyOf` accepted a lone `minimum` or `maximum` as sufficient. Now requires `minimum` and `maximum` together, or `format` alone. Also extended to OpenAPI 2 parameters and to parameters declared at the path-item and `components`/`parameters` level, not just inline on the operation.
- OAR014 / OAR015 - ResourceLevel - Issue message now shows the configured min/max-level values instead of a hardcoded number.
- OAR004 / OAR040 - Wso2Scopes - Issue message now shows the configured `pattern` instead of a static text.
- Null-safety in recursive-descent JSONPath `given` expressions (OAR016, OAR037, OAR052, OAR074, OAR075, OAR076, OAR081, OAR082) - A single `null` node in a document (e.g. `type: null`, `properties: null`, `items: null`, a null property value, or a parameter without `schema`) made filters like `$..[?(@.type==...)]` / `$..[?(@.properties)]` / `parameters[?(@.schema.type==...)]` throw and abort the whole lint run. Added a null guard (`@ && ...`) to each filter; behavior on valid documents is unchanged (a null node was never a valid match).

### Changed

- OAR025 - The shared `apq-collection-query-param-required` function now also validates the parameter type for OAR025, keyed by rule code; when `$limit` is present but its type is not `integer`, a distinct type message is emitted.
- OAR020 - Renamed the `parameter-name` functionOption to `parameterName` (Sonar-aligned); explicit `paths`/`pathValidationStrategy` defaults (`/me,/health,/ping,/status`, `/exclude`).
- OAR021 - Same alignment as OAR020 for `$exclude`.
- OAR022 - Switched from builtin `schema` to `apq-collection-query-param-required`; presence-only over paginated (206) `/examples` collection GETs, with configurable `paths`/`pathValidationStrategy`.
- OAR025 - Same as OAR022 for `$limit`; dropped the `type: integer` requirement.
- OAR085 - Refreshed `docs/resources/OAR085.md` to list the current default versions (including `3.1.0` and `3.2.0`).
- OAR015 - ResourceLevelMaxAllowed - Renamed the `maxDepth` functionOption to `max-level-allowed` to match the Sonar parameter name.
- OAR040 - StandardWso2ScopesName - Switched from the core `pattern` function (option `match`) to `apq-forbidden-characters` (option `pattern`) to match the Sonar parameter name; detection unchanged.
- OAR085 - Added `3.2.0` to the default `valid-versions` (`2.0,3.0.0,3.0.1,3.0.2,3.0.3,3.1.0,3.2.0`).
- Generalized `apq-security-required-response` with a `response-code` option (default `"401"`), shared by OAR035 (401) and OAR096 (403).
- Bumped `@stoplight/spectral-core` (`^1.19.5` → `1.23.0`), `@stoplight/spectral-rulesets` (`^1.20.2` → `1.22.2`), `@stoplight/spectral-functions` (`^1.9.0` → `^1.10.5`) and `@stoplight/spectral-ruleset-migrator` (`^1.10.0` → `^1.12.1`) in `devDependencies`.
- OAR015 - ResourceLevelMaxAllowed - Renamed the `maxDepth` functionOption to `max-level-allowed` to match the Sonar parameter name.
- OAR040 - StandardWso2ScopesName - Switched from the core `pattern` function (option `match`) to `apq-forbidden-characters` (option `pattern`) to match the Sonar parameter name; detection unchanged.


## [1.4.1-beta.5] - 2026-08-24

### Changed

- OAR025 - The shared `apq-collection-query-param-required` function now also validates the parameter type for OAR025, keyed by rule code; when `$limit` is present but its type is not `integer`, a distinct type message is emitted.


## [1.4.1-beta.4] - 2026-08-14

### Changed

- OAR020 - Renamed the `parameter-name` functionOption to `parameterName` (Sonar-aligned); explicit `paths`/`pathValidationStrategy` defaults (`/me,/health,/ping,/status`, `/exclude`).
- OAR021 - Same alignment as OAR020 for `$exclude`.
- OAR022 - Switched from builtin `schema` to `apq-collection-query-param-required`; presence-only over paginated (206) `/examples` collection GETs, with configurable `paths`/`pathValidationStrategy`.
- OAR025 - Same as OAR022 for `$limit`; dropped the `type: integer` requirement.


## [1.4.1-beta.3] - 2026-08-12

### Fixed

- OAR035 - Honor an operation-level `security: []` explicit opt-out: the operation is unsecured, so no 401 is required even when document-level security is defined.
- OAR096 - Same `security: []` opt-out fix (shared `apq-security-required-response` function): no 403 required for opted-out operations.

### Added

- OAR081 - Test coverage pinning the current behavior: only string-typed `password` fields are validated; a non-string `password` (e.g. `type: integer`) is intentionally out of scope.

### Changed

- OAR085 - Refreshed `docs/resources/OAR085.md` to list the current default versions (including `3.1.0` and `3.2.0`).


## [1.4.1-beta.2] - 2026-08-05

### Fixed

- OAR035 - `apq-spectral.json` now uses the `apq-security-required-response` function; it still used the core `truthy` over `$.paths[*][*].responses`, requiring a 401 on every operation regardless of whether security was defined.
- OAR069 - Now raises one issue per offending `path`/`query` parameter, anchored to the parameter, instead of a single issue per operation on the `responses` line; `description`/`message` updated to reference the required Bad Request (400) response.
- OAR096 - The 403 requirement is now conditional on security; it previously used the core `truthy` and flagged every operation missing a 403. Reuses `apq-security-required-response` with a `response-code: "403"` option.
- OAR081 - `apq-spectral.json` now uses the `apq-password-format` function over `$..properties`; it carried a stale, incorrect definition (built-in `pattern` over `$..properties[?(@.type == 'string' && @.format == 'number')]`).
- `apq-binary-format-check` (OAR082) - Guard against a null-valued property schema (e.g. `product: null`) before reading `.type`.
- `apq-spectral.json` - Registered `apq-security-required-response`, `apq-path-param-query-conflict` and `apq-password-format` in the `functions` array (referenced by rules but not registered).
- OAR044 - MediaType - Media type parameters now follow RFC 9110 (charset without space, other parameter names, multiple parameters); type/subtype can no longer start with `.`. Synced `apq-spectral.json` with `apq-spectral.yaml` and added the missing `oar044-media-type.test.js` test.
- OAR074 - NumericParameterIntegrity - Spectral's `anyOf` accepted a lone `minimum` or `maximum` as sufficient. Now requires `minimum` and `maximum` together, or `format` alone. Also extended to OpenAPI 2 parameters and to parameters declared at the path-item and `components`/`parameters` level, not just inline on the operation.
- OAR014 / OAR015 - ResourceLevel - Issue message now shows the configured min/max-level values instead of a hardcoded number.
- OAR004 / OAR040 - Wso2Scopes - Issue message now shows the configured `pattern` instead of a static text.

### Changed

- OAR015 - ResourceLevelMaxAllowed - Renamed the `maxDepth` functionOption to `max-level-allowed` to match the Sonar parameter name.
- OAR040 - StandardWso2ScopesName - Switched from the core `pattern` function (option `match`) to `apq-forbidden-characters` (option `pattern`) to match the Sonar parameter name; detection unchanged.
- OAR085 - Added `3.2.0` to the default `valid-versions` (`2.0,3.0.0,3.0.1,3.0.2,3.0.3,3.1.0,3.2.0`).
- Generalized `apq-security-required-response` with a `response-code` option (default `"401"`), shared by OAR035 (401) and OAR096 (403).
- Bumped `@stoplight/spectral-core` (`^1.19.5` → `1.23.0`), `@stoplight/spectral-rulesets` (`^1.20.2` → `1.22.2`), `@stoplight/spectral-functions` (`^1.9.0` → `^1.10.5`) and `@stoplight/spectral-ruleset-migrator` (`^1.10.0` → `^1.12.1`) in `devDependencies`.

### Changed

- OAR015 - ResourceLevelMaxAllowed - Renamed the `maxDepth` functionOption to `max-level-allowed` to match the Sonar parameter name.
- OAR040 - StandardWso2ScopesName - Switched from the core `pattern` function (option `match`) to `apq-forbidden-characters` (option `pattern`) to match the Sonar parameter name; detection unchanged.

## [1.4.1-beta.1] - 2026-07-31

### Fixed

- Null-safety in recursive-descent JSONPath `given` expressions (OAR016, OAR037, OAR052, OAR074, OAR075, OAR076, OAR081, OAR082) - A single `null` node in a document (e.g. `type: null`, `properties: null`, `items: null`, a null property value, or a parameter without `schema`) made filters like `$..[?(@.type==...)]` / `$..[?(@.properties)]` / `parameters[?(@.schema.type==...)]` throw and abort the whole lint run. Added a null guard (`@ && ...`) to each filter; behavior on valid documents is unchanged (a null node was never a valid match).


## [1.4.0] - 2026-07-28

### Fixed

- OAR014 - ResourceLevelWithinNonSuggestedRange - Added `min-level`/`max-level` support; default changed from `maxDepth: 3` to `min-level: 4` / `max-level: 5`, matching the documented "4 and 5" range and the equivalent Sonar rule.
- OAR038 - StandardCreateResponse - `apq-valid-response-schema` never read its `options` (named `_options`) and hardcoded `'data'` as the only valid top-level property name. Now reads a configurable `data-property` functionOption.
- OAR085 - OpenAPIVersion - used the core `pattern` function with a hardcoded regex; there was no way to express a configurable version list. Replaced with a new function, `apq-valid-openapi-version`, that reads a `valid-versions` functionOption.
- OAR004 - ValidWso2ScopesRoles - `apq-forbidden-characters` ignored its `options` entirely and used a hardcoded regex. Now reads a configurable `pattern` functionOption (default unchanged).
- OAR082 - BinaryOrByteFormat - `apq-spectral.json` was wired to the core `pattern` function against `$..properties.*` instead of `apq-binary-format-check`, which wasn't even registered in its `functions` array. This caused both the reported false positives on unrelated `integer`/`format: int32` properties and the inert `fields-to-apply` option.
- OAR019/OAR020/OAR021 - $select/$expand/$exclude required as a query parameter - replaced the hardcoded exclusion regexes baked into each rule's `given` with a new shared function, `apq-collection-query-param-required`, exposing `parameter-name` (required), `paths`, and `pathValidationStrategy`.
- OAR044 - MediaType - Synced the fix into `apq-spectral.json`, which had been missed in 1.4.0-beta.2 (only `apq-spectral.yaml` was updated). The JSON still carried the old regex `^application/[a-zA-Z0-9-_]+$` (rejecting `application/ld+json` and Excel vendor types), a broken `field: "name"`, and a responses-only `given`. Since QA lints against the JSON, valid media types kept being reported as invalid.
- OAR017 - AlternatePaths - Synced the fix into `apq-spectral.json`, which still had `except: ["me","get","search"]` (missing `delete`) while `apq-spectral.yaml` already carried it. Paths such as `/greetings/delete` no longer trigger the rule when linting with the JSON ruleset.
- OAR028 - FilterParameter - Fixed false positives in `apq-spectral.json`: the JSON ruleset had `given: "$.paths[*].get"` without the exclusion regex that `apq-spectral.yaml` already carried. Updated eliminating spurious findings on `/me` endpoints, detail endpoints ending with `/{id}`, and health-check paths (`status`, `health`, `ping`).
- OAR017 - AlternatePaths - Added `delete` to the `except` list (default is now `get,me,search,delete`); paths ending with `/delete` are now treated as pseudo-parameters and no longer trigger the alternation rule.
- OAR044 - MediaType - Fixed overly restrictive regex that rejected valid RFC 6838 media types: vendor-specific types (`application/vnd.ms-excel`, `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`, `application/vnd.github+json`), structured suffixes (`application/ld+json`), non-`application/` families (`text/csv`, `image/png`, `multipart/form-data`), parameterised types (`text/plain; charset=utf-8`), and wildcards (`*/*`, `image/*`). Extended `given` to also validate `requestBody` content.

### Changed

- OAR037 - StringFormat - String schemas must now declare a valid `format`, or a valid `pattern` when no `format` is defined. Aligns with the equivalent security-classified change on the Sonar side (`OAR037StringFormatCheck`).
- OAR037 - StringFormat - Rule no longer fires when a string schema omits the `format` field entirely; it only fires when `format` is present but not a recognized value.
- OAR031 - ExamplesCoverage - Levels are now validated **independently**, each with a level-specific message and precise (per-property) reporting location. The response/request-body level requires a body-level example (a media-type `example`/`examples` or a root `schema.example`); per-property examples no longer satisfy it. This is stricter than 1.3.0 and may surface new findings on existing specs — recommend a minor (or major) version bump on release.

### Added

- OAR020 - ExpandParameter - Added test coverage confirming that single-resource paths ending with a path parameter (e.g. `/users/{id}`), `/me` paths, and health-check paths are correctly excluded.
- OAR021 - ExcludeParameter - Added test coverage confirming that single-resource paths ending with a path parameter (e.g. `/users/{id}`) are correctly excluded from this rule.
- OAR022 - OrderbyParameter - Added test coverage confirming that single-resource paths ending with a path parameter (e.g. `/users/{id}`) with a 206 response are correctly excluded from this rule.
- OAR025 - LimitParameter - Added test coverage confirming that single-resource paths ending with a path parameter (e.g. `/users/{id}`) with a 206 response are correctly excluded from this rule.
- OAR028 - FilterParameter - Added test coverage for excluded paths (`/users/me`, `/users/me/settings`, `/pets/{petId}`, `/status`, `/health`, `/ping`) to `ok-example.js` for both OAP2 and OAP3, verifying the rule does not fire on these endpoints.
- OAR031 - ExamplesCoverage - Per-level configuration via `functionOptions` (`validateResponse`, `validateRequestBody`, `validateParameter`, `validateProperty`), all enabled by default; each level can be disabled independently.


## [1.4.0-beta.6] - 2026-07-13

### Fixed

- OAR014 - ResourceLevelWithinNonSuggestedRange - Added `min-level`/`max-level` support; default changed from `maxDepth: 3` to `min-level: 4` / `max-level: 5`, matching the documented "4 and 5" range and the equivalent Sonar rule.
- OAR038 - StandardCreateResponse - `apq-valid-response-schema` never read its `options` (named `_options`) and hardcoded `'data'` as the only valid top-level property name. Now reads a configurable `data-property` functionOption.
- OAR085 - OpenAPIVersion - used the core `pattern` function with a hardcoded regex; there was no way to express a configurable version list. Replaced with a new function, `apq-valid-openapi-version`, that reads a `valid-versions` functionOption.
- OAR004 - ValidWso2ScopesRoles - `apq-forbidden-characters` ignored its `options` entirely and used a hardcoded regex. Now reads a configurable `pattern` functionOption (default unchanged).
- OAR082 - BinaryOrByteFormat - `apq-spectral.json` was wired to the core `pattern` function against `$..properties.*` instead of `apq-binary-format-check`, which wasn't even registered in its `functions` array. This caused both the reported false positives on unrelated `integer`/`format: int32` properties and the inert `fields-to-apply` option.
- OAR019/OAR020/OAR021 - $select/$expand/$exclude required as a query parameter - replaced the hardcoded exclusion regexes baked into each rule's `given` with a new shared function, `apq-collection-query-param-required`, exposing `parameter-name` (required), `paths`, and `pathValidationStrategy`.


## [1.4.0-beta.5] - 2026-07-08

### Changed

- OAR037 - StringFormat - String schemas must now declare a valid `format`, or a valid `pattern` when no `format` is defined. Aligns with the equivalent security-classified change on the Sonar side (`OAR037StringFormatCheck`).

## [1.4.0-beta.4] - 2026-07-06

### Fixed

- OAR044 - MediaType - Synced the fix into `apq-spectral.json`, which had been missed in 1.4.0-beta.2 (only `apq-spectral.yaml` was updated). The JSON still carried the old regex `^application/[a-zA-Z0-9-_]+$` (rejecting `application/ld+json` and Excel vendor types), a broken `field: "name"`, and a responses-only `given`. Since QA lints against the JSON, valid media types kept being reported as invalid.
- OAR017 - AlternatePaths - Synced the fix into `apq-spectral.json`, which still had `except: ["me","get","search"]` (missing `delete`) while `apq-spectral.yaml` already carried it. Paths such as `/greetings/delete` no longer trigger the rule when linting with the JSON ruleset.


## [1.4.0-beta.3] - 2026-06-25

### Fixed

- OAR028 - FilterParameter - Fixed false positives in `apq-spectral.json`: the JSON ruleset had `given: "$.paths[*].get"` without the exclusion regex that `apq-spectral.yaml` already carried. Updated eliminating spurious findings on `/me` endpoints, detail endpoints ending with `/{id}`, and health-check paths (`status`, `health`, `ping`).

## [1.4.0-beta.2] - 2026-06-24

### Changed

- OAR037 - StringFormat - Rule no longer fires when a string schema omits the `format` field entirely; it only fires when `format` is present but not a recognized value.

### Fixed

- OAR017 - AlternatePaths - Added `delete` to the `except` list (default is now `get,me,search,delete`); paths ending with `/delete` are now treated as pseudo-parameters and no longer trigger the alternation rule.
- OAR044 - MediaType - Fixed overly restrictive regex that rejected valid RFC 6838 media types: vendor-specific types (`application/vnd.ms-excel`, `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`, `application/vnd.github+json`), structured suffixes (`application/ld+json`), non-`application/` families (`text/csv`, `image/png`, `multipart/form-data`), parameterised types (`text/plain; charset=utf-8`), and wildcards (`*/*`, `image/*`). Extended `given` to also validate `requestBody` content.

### Added

- OAR020 - ExpandParameter - Added test coverage confirming that single-resource paths ending with a path parameter (e.g. `/users/{id}`), `/me` paths, and health-check paths are correctly excluded.
- OAR021 - ExcludeParameter - Added test coverage confirming that single-resource paths ending with a path parameter (e.g. `/users/{id}`) are correctly excluded from this rule.
- OAR022 - OrderbyParameter - Added test coverage confirming that single-resource paths ending with a path parameter (e.g. `/users/{id}`) with a 206 response are correctly excluded from this rule.
- OAR025 - LimitParameter - Added test coverage confirming that single-resource paths ending with a path parameter (e.g. `/users/{id}`) with a 206 response are correctly excluded from this rule.
- OAR028 - FilterParameter - Added test coverage for excluded paths (`/users/me`, `/users/me/settings`, `/pets/{petId}`, `/status`, `/health`, `/ping`) to `ok-example.js` for both OAP2 and OAP3, verifying the rule does not fire on these endpoints.

## [1.4.0-beta.1] - 2026-06-15

### Added

- OAR031 - ExamplesCoverage - Per-level configuration via `functionOptions` (`validateResponse`, `validateRequestBody`, `validateParameter`, `validateProperty`), all enabled by default; each level can be disabled independently.

### Changed

- OAR031 - ExamplesCoverage - Levels are now validated **independently**, each with a level-specific message and precise (per-property) reporting location. The response/request-body level requires a body-level example (a media-type `example`/`examples` or a root `schema.example`); per-property examples no longer satisfy it. This is stricter than 1.3.0 and may surface new findings on existing specs — recommend a minor (or major) version bump on release.


## [1.3.0] - 2026-06-04

### Added

- OAR038 - StandardCreateResponse - POST 201 responses must have a schema with a `data` or `error` property, each with at least one sub-property defined
- OAR043 - ParsingError - OpenAPI file cannot be parsed

### Changed

- OAR031 - ExamplesCoverage - Responses, Request Body, Parameters and Properties must have an example defined

### Fixed

- OAR004 - ValidWso2ScopesRoles - Fixed validation for `roles` defined as YAML/JSON array and updated allowed characters pattern
- OAR008 - AllowedHttpVerb - Fixed rule logic replacing incorrect `truthy` check with `falsy` check on forbidden verbs
- OAR014 - ResourceLevelWithinNonSuggestedRange - Fixed depth count to exclude path parameters and special segments
- OAR015 - ResourceLevelMaxAllowed - Fixed false negative for paths composed entirely of path parameters
- OAR017 - AlternatePaths - Fixed false positives and aligned rule message; expanded test coverage
- OAR020 - ExpandParameter - Fixed false negative where GET operations with absent `parameters` block were not detected
- OAR021 - ExcludeParameter - Fixed false negative where GET operations with absent `parameters` block were not detected
- OAR028 - FilterParameter - Fixed rule to report one issue per operation
- OAR031 - ExamplesCoverage - Fixed false positive on schema properties without explicit `type` field; added body-param property check
- OAR037 - StringFormat - Fixed false negative for string schemas without `format` field; added valid formats and excluded `enum` fields
- OAR043 - ParsingError - Updated error messages
- OAR066 - SnakeCaseNamingConvention - Fixed false positives on non-body parameter schema properties and industry-standard name prefixes
- OAR073 - RateLimit - Fixed false positive for health-check paths; extended excluded paths list


## [1.3.0-beta.6] - 2026-06-02

### Fixed

- OAR017 - AlternatePaths - Aligned rule message. Expanded test coverage from 1 to 3 failing cases covering all three violation types: path starting with parameter (`/{id}`), consecutive static segments (`/a/b`), and consecutive path parameters (`/{a}/{b}`).
- OAR028 - FilterParameter - Updated `docs/resources/OAR028.md` to correctly show one issue per operation (not per non-`$filter` parameter), reflecting the actual rule behavior.
- OAR031 - ExamplesCoverage - Fixed false positive where schema properties without an explicit `type` field (e.g. HAL/HATEOAS `_links` sub-properties like `self`, `next`, `previous`) were incorrectly flagged as missing an example. The property-level check now only fires when `type` is explicitly declared, aligning with Sonar's `!type.isMissing()` guard. Body-param property check now also checks properties inside `in: body` parameter schemas.
- OAR066 - SnakeCaseNamingConvention - Fixed false positive where non-body parameter schema properties (query/path/header/cookie params in OAP3) were validated for snake_case. Changed the `given` from `parameters[*]` to `parameters[?(@.in=='body')]` so only OAP2 body parameters are checked.

## [1.3.0-beta.5] - 2026-05-31

### Fixed

- OAR017 - AlternatePaths - Fixed false positive by checking the first segment against `except` before the loop and treating it as a pseudo-variable when it matches.
- OAR020 - ExpandParameter - Fixed false negative where GET operations with the `parameters` block entirely absent were not detected.
- OAR021 - ExcludeParameter - Same fix as OAR020 applied for `$exclude` parameter.
- OAR037 - StringFormat - Fixed false negative where string schemas without a `format` field were not reported. Replaced built-in `schema` function with custom `apq-schema-format` function that fires for both missing and invalid formats, aligning with Sonar behavior.
- OAR038 - StandardCreateResponse - New rule: POST 201 responses must have a schema with a `data` or `error` property, each with at least one sub-property defined. Added custom function `apq-valid-response-schema`.
- OAR066 - SnakeCaseNamingConvention - Fixed false positives on industry-standard property name prefixes. Replaced built-in function with `pattern.match` using regex which exempts: `_`-prefixed names, `@`-prefixed names and `x-`-prefixed names.
- OAR073 - RateLimit - Fixed false positive where health-check paths still triggered the rule. Extended excluded paths to: `/status`, `/health`, `/health-check`, `/ping`, `/liveness`, `/readiness`, aligning with Sonar's default exclusion list.

## [1.3.0-beta.4] - 2026-05-29

### Fixed

- OAR004 - ValidWso2ScopesRoles - Fixed false negative where `roles` defined as a YAML/JSON array were not validated element by element. Added custom function to handle both string and array values, reporting an error for each invalid array element individually.
- OAR014 - ResourceLevelWithinNonSuggestedRange - Updated documentation (`docs/resources/OAR014.md`) to correctly state that path parameters (e.g. `{customerId}`) and special segments (e.g. `me`) are excluded from the depth count — only literal resource names count.
- OAR015 - ResourceLevelMaxAllowed - Fixed false negative where paths composed entirely of path parameters (e.g. `/{p1}/{p2}/{p3}/{p4}/{p5}/{p6}`) were not detected. Path parameters and `/me` segments are excluded from the depth count, and only literal resource names count toward the limit.

## [1.3.0-beta.3] - 2026-05-27

### Fixed
- OAR004 - ValidWso2ScopesRoles - Updated allowed characters pattern from `^[A-Za-z0-9_]+$` to `^[a-zA-Z0-9_\-., ]+$`, allowing comma-separated roles, dashes and dots.
- OAR008 - AllowedHttpVerb - Fixed rule logic: replaced incorrect `truthy` check on allowed verbs with `falsy` check on forbidden verbs (`head`, `options`, `trace`).
- OAR043 - ParsingError - Updating error messages.

## [1.3.0-beta.2] - 2026-05-26

### Fixed
- OAR031 - Examples - Fixed error message

## [1.3.0-beta.1] - 2026-05-20

### Added
- OAR043 - ParsingError - OpenAPI file cannot be parsed

### Changed
- OAR031 - Examples - Responses, Request Body, Parameters and Properties must have an example defined

### Fixed
- OAR014 - ResourceLevelWithinNonSuggestedRange - Resources depth level should be below the non-suggested range

## [1.2.0] - 2026-04-30

### Changed
- OAR018 - ResourcesByVerb - Added POST patterns for `archive`, `clone` and `restore` actions.
- OAR019 - SelectParameter - Narrowed scope to collection endpoints, excluding `/me`, detail and health check paths
- OAR020 - ExpandParameter - Narrowed scope to collection endpoints, excluding `/me`, detail and health check paths
- OAR021 - ExcludeParameter - Narrowed scope to collection endpoints, excluding `/me`, detail and health check paths
- OAR023 - TotalParameter - Narrowed scope to collection endpoints, excluding `/me`, detail and health check paths
- OAR024 - StartParameter - Narrowed scope to collection endpoints, excluding `/me`, detail and health check paths
- OAR025 - LimitParameter - Narrowed scope to exclude health check paths; `$limit` parameter now requires `schema.type: integer`
- OAR030 - StatusEndpoint - Replaced hardcoded `/status` path check with configurable `apq-status-endpoint-check` function
- OAR032 - AmbiguousElementsPath - Replaced regex pattern with configurable `apq-check-ambiguous-path` function
- OAR033 - HttpHeaders - Clarified description and message to indicate REQUEST header validation only
- OAR034 - StandardPagedResponseSchema - Replaced content existence check with `apq-paged-response-check` function validating full paging schema.
- OAR035 - UnauthorizedResponse - Replaced field-level 401 check with `apq-security-required-response` function
- OAR037 - StringFormat - Added valid string formats; excluded `enum` fields from format validation
- OAR051 - DescriptionDiffersSummary - Updated description and message for clarity

### Fixed
- OAR028 - FilterParameter - $filter must be defined as a query parameter in this operation.
- OAR066 - SnakeCaseNamingConvention - RequestBody and Responses schema property names must be compliant with the snake_case naming convention.

## [1.1.2] - 2026-03-25

### Fixed
- OAR014 - ResourceLevelWithinNonSuggestedRange - The number of parts of the path must be less than 4
- OAR022 - OrderbyParameter - $orderby must be defined as a query parameter in this operation
- OAR025 - LimitParameter - $limit must be defined as a query parameter in this operation
- OAR010 - DefaultResponseMediaType - Default response media type should be defined for responses
- OAR100 - LastPartBasePath - The last part of the path should be the API version

## [1.1.1] - 2026-03-04

### Fixed
- OAR016 - NumericFormat - Numeric types must use a valid format for their type
- OAR031 - Examples - Parameters, Request Body and Responses must have an examples defined
- OAR076 - NumericFormat - Schema should use well-defined type and format
- OAR091 - ParamOnlyRef - Parameters must contain only $ref references
- OAR011 - NamingConvention - The resource names with more than two words must be compliant with the standard naming convention

## [1.1.0] - 2026-01-07

### Added

New rules added
- OAR042 - BasePath - Base path must be compliant with the standard
- OAR053 - ResponseHeaders - There are mandatory response headers and others that are not allowed
- OAR113 - CustomField - Field or extension must be at the assigned location
- OAR115 - VerifyRequiredFields - The data in the required field must exist in schema parameters

### Fixed

- OAR078 - VerbsSecurity
- OAR079 - PathParameter404

## [1.0.0] - 2025-12-29

### Added

New rules added
- OAR052 - UndefinedNumericFormat - Numeric types requires a forma
- OAR114 - HttpResponseHeaders - There are mandatory request headers and others that are not allowed
- OAR039 - StandardResponseCodes - Response codes must be defined according to the standard
