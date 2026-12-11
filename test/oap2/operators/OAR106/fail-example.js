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
      "patch": {
        "operationId": "patchWorkOrders3",
        "summary": "PATCH /work-orders",
        "tags": [
          "Work Orders"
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
    "/work-orders/get": {
      "patch": {
        "operationId": "patchWorkOrdersGet3",
        "summary": "PATCH /work-orders/get",
        "tags": [
          "Work Orders"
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
      "patch": {
        "operationId": "patchWorkOrdersWorkOrderIdDelete2",
        "summary": "PATCH /work-orders/{workOrderId}/delete",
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
    "/work-orders/Get": {
      "patch": {
        "operationId": "patchWorkOrdersGet4",
        "summary": "PATCH /work-orders/Get",
        "tags": [
          "Work Orders"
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
    "/work-orders/{delete}": {
      "patch": {
        "operationId": "patchWorkOrdersDelete2",
        "summary": "PATCH /work-orders/{delete}",
        "tags": [
          "Work Orders"
        ],
        "parameters": [
          {
            "name": "delete",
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
    "/technicians/DELETE/": {
      "patch": {
        "operationId": "patchTechniciansDELETE2",
        "summary": "PATCH /technicians/DELETE/",
        "tags": [
          "Work Orders"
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
    "//crews//get": {
      "patch": {
        "operationId": "patchCrewsGet2",
        "summary": "PATCH //crews//get",
        "tags": [
          "Work Orders"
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
    "/get/{workOrderId}/delete": {
      "patch": {
        "operationId": "patchGetWorkOrderIdDelete2",
        "summary": "PATCH /get/{workOrderId}/delete",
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
    "/work-orders/find": {
      "patch": {
        "operationId": "patchWorkOrdersFind3",
        "summary": "PATCH /work-orders/find",
        "tags": [
          "Work Orders"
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
    "/budgets": {
      "patch": {
        "operationId": "patchBudgets3",
        "summary": "PATCH /budgets",
        "tags": [
          "Work Orders"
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
    "/targets/{targetId}": {
      "patch": {
        "operationId": "patchTargetsTargetId3",
        "summary": "PATCH /targets/{targetId}",
        "tags": [
          "Work Orders"
        ],
        "parameters": [
          {
            "name": "targetId",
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
    "/work-orders/getAll": {
      "patch": {
        "operationId": "patchWorkOrdersGetAll3",
        "summary": "PATCH /work-orders/getAll",
        "tags": [
          "Work Orders"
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
    "/deleted-items": {
      "patch": {
        "operationId": "patchDeletedItems3",
        "summary": "PATCH /deleted-items",
        "tags": [
          "Work Orders"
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
    "/work-orders/get.json": {
      "patch": {
        "operationId": "patchWorkOrdersGetJson3",
        "summary": "PATCH /work-orders/get.json",
        "tags": [
          "Work Orders"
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
    "/": {
      "patch": {
        "operationId": "patchRoot3",
        "summary": "PATCH /",
        "tags": [
          "Work Orders"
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
    "/reports/get": {
      "post": {
        "operationId": "postReportsGet11",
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
      "patch": {
        "operationId": "patchXGetRoutes3",
        "summary": "PATCH /x-get-routes",
        "tags": [
          "Extensions"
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
