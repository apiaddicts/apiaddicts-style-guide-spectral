module.exports = {
  "swagger": "2.0",
  "info": {
    "title": "Field Service Work Orders API",
    "description": "Work orders, crews and technicians of the field service teams.",
    "version": "2.4.0"
  },
  "host": "api.fieldservice.example.com",
  "basePath": "/field-service/v2",
  "schemes": [
    "https"
  ],
  "consumes": [
    "application/json"
  ],
  "produces": [
    "application/json"
  ],
  "paths": {
    "/work-orders": {
      "get": {
        "operationId": "getWorkOrders4",
        "summary": "GET /work-orders",
        "tags": [
          "Work Orders"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/work-orders/{workOrderId}": {
      "get": {
        "operationId": "getWorkOrdersWorkOrderId2",
        "summary": "GET /work-orders/{workOrderId}",
        "tags": [
          "Work Orders"
        ],
        "parameters": [
          {
            "name": "workOrderId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/work-orders/find": {
      "get": {
        "operationId": "getWorkOrdersFind4",
        "summary": "GET /work-orders/find",
        "tags": [
          "Work Orders"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/budgets": {
      "get": {
        "operationId": "getBudgets4",
        "summary": "GET /budgets",
        "tags": [
          "Work Orders"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/targets/{targetId}": {
      "get": {
        "operationId": "getTargetsTargetId4",
        "summary": "GET /targets/{targetId}",
        "tags": [
          "Work Orders"
        ],
        "parameters": [
          {
            "name": "targetId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/work-orders/getAll": {
      "get": {
        "operationId": "getWorkOrdersGetAll4",
        "summary": "GET /work-orders/getAll",
        "tags": [
          "Work Orders"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/deleted-items": {
      "get": {
        "operationId": "getDeletedItems4",
        "summary": "GET /deleted-items",
        "tags": [
          "Work Orders"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/work-orders/get.json": {
      "get": {
        "operationId": "getWorkOrdersGetJson4",
        "summary": "GET /work-orders/get.json",
        "tags": [
          "Work Orders"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/": {
      "get": {
        "operationId": "getRoot4",
        "summary": "GET /",
        "tags": [
          "Work Orders"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/reports/get": {
      "post": {
        "operationId": "postReportsGet4",
        "summary": "POST /reports/get",
        "tags": [
          "Reports"
        ],
        "parameters": [
          {
            "name": "body",
            "in": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/work-orders/{workOrderId}/delete": {
      "post": {
        "operationId": "postWorkOrdersWorkOrderIdDelete2",
        "summary": "POST /work-orders/{workOrderId}/delete",
        "tags": [
          "Work Orders"
        ],
        "parameters": [
          {
            "name": "workOrderId",
            "in": "path",
            "required": true,
            "type": "string"
          },
          {
            "name": "body",
            "in": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "x-get-routes": {
      "get": {
        "operationId": "getXGetRoutes4",
        "summary": "GET /x-get-routes",
        "tags": [
          "Extensions"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Resource"
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    }
  },
  "definitions": {
    "Resource": {
      "type": "object",
      "required": [
        "id"
      ],
      "properties": {
        "id": {
          "type": "string"
        },
        "status": {
          "type": "string"
        },
        "notes": {
          "type": "string"
        }
      }
    }
  }
};
