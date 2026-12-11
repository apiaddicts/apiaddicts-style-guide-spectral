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
        "operationId": "getWorkOrders3",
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
    "/work-orders/get": {
      "get": {
        "operationId": "getWorkOrdersGet3",
        "summary": "GET /work-orders/get",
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
    "/work-orders/{workOrderId}/delete": {
      "get": {
        "operationId": "getWorkOrdersWorkOrderIdDelete2",
        "summary": "GET /work-orders/{workOrderId}/delete",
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
    "/work-orders/Get": {
      "get": {
        "operationId": "getWorkOrdersGet4",
        "summary": "GET /work-orders/Get",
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
    "/work-orders/{delete}": {
      "get": {
        "operationId": "getWorkOrdersDelete2",
        "summary": "GET /work-orders/{delete}",
        "tags": [
          "Work Orders"
        ],
        "parameters": [
          {
            "name": "delete",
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
    "/technicians/DELETE/": {
      "get": {
        "operationId": "getTechniciansDELETE2",
        "summary": "GET /technicians/DELETE/",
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
    "//crews//get": {
      "get": {
        "operationId": "getCrewsGet2",
        "summary": "GET //crews//get",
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
    "/get/{workOrderId}/delete": {
      "get": {
        "operationId": "getGetWorkOrderIdDelete2",
        "summary": "GET /get/{workOrderId}/delete",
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
        "operationId": "getWorkOrdersFind3",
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
        "operationId": "getBudgets3",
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
        "operationId": "getTargetsTargetId3",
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
        "operationId": "getWorkOrdersGetAll3",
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
        "operationId": "getDeletedItems3",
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
        "operationId": "getWorkOrdersGetJson3",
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
        "operationId": "getRoot3",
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
        "operationId": "postReportsGet3",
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
    "x-get-routes": {
      "get": {
        "operationId": "getXGetRoutes3",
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
