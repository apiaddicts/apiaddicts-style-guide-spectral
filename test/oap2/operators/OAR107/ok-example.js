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
      "delete": {
        "operationId": "deleteWorkOrders4",
        "summary": "DELETE /work-orders",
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
      "delete": {
        "operationId": "deleteWorkOrdersWorkOrderId2",
        "summary": "DELETE /work-orders/{workOrderId}",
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
      "delete": {
        "operationId": "deleteWorkOrdersFind4",
        "summary": "DELETE /work-orders/find",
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
      "delete": {
        "operationId": "deleteBudgets4",
        "summary": "DELETE /budgets",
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
      "delete": {
        "operationId": "deleteTargetsTargetId4",
        "summary": "DELETE /targets/{targetId}",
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
      "delete": {
        "operationId": "deleteWorkOrdersGetAll4",
        "summary": "DELETE /work-orders/getAll",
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
      "delete": {
        "operationId": "deleteDeletedItems4",
        "summary": "DELETE /deleted-items",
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
      "delete": {
        "operationId": "deleteWorkOrdersGetJson4",
        "summary": "DELETE /work-orders/get.json",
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
      "delete": {
        "operationId": "deleteRoot4",
        "summary": "DELETE /",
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
        "operationId": "postReportsGet16",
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
        "operationId": "postWorkOrdersWorkOrderIdDelete8",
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
      "delete": {
        "operationId": "deleteXGetRoutes4",
        "summary": "DELETE /x-get-routes",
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
