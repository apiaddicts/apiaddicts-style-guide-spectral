module.exports = {
  "openapi": "3.0.0",
  "info": {
    "version": "1.0.0",
    "title": "Swagger Petstore"
  },
  "paths": {
    "/examples": {
      "get": {
        "parameters": [
          { "name": "$orderby", "in": "query", "schema": { "type": "string" } }
        ],
        "responses": { "206": { "description": "ok" } }
      }
    },
    "/examples/featured": {
      "get": {
        "parameters": [
          { "name": "$orderby", "in": "query", "schema": { "type": "string" } }
        ],
        "responses": { "206": { "description": "ok" } }
      }
    },
    "/catalog/examples": {
      "get": {
        "parameters": [
          { "name": "$orderby", "in": "query", "schema": { "type": "string" } }
        ],
        "responses": { "206": { "description": "ok" } }
      }
    },
    "/examples/not-paginated": {
      "get": {
        "responses": { "200": { "description": "no 206 -> rule does not apply" } }
      }
    },
    "/users": {
      "get": {
        "parameters": [
          { "name": "$orderby", "in": "query", "schema": { "type": "string" } }
        ],
        "responses": { "206": { "description": "ok" } }
      }
    },
    "/me": {
      "get": {
        "responses": { "206": { "description": "excluded by the default paths, ignored" } }
      }
    },
    "/examples/{id}": {
      "get": {
        "responses": { "206": { "description": "detail endpoint, ignored" } }
      }
    }
  }
};
