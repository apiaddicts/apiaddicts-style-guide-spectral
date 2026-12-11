module.exports = {
  "swagger": "2.0",
  "info": {
    "title": "Field Service Technicians API",
    "description": "Technicians, their visits and the exported reports of the field service teams.",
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
    "/technicians": {
      "post": {
        "operationId": "postTechnicians4",
        "summary": "POST /technicians",
        "tags": [
          "Technicians"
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
    "/technicians/{technicianId}/visits": {
      "post": {
        "operationId": "postTechniciansTechnicianIdVisits4",
        "summary": "POST /technicians/{technicianId}/visits",
        "tags": [
          "Technicians"
        ],
        "parameters": [
          {
            "name": "technicianId",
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
    "/technicians/me/schedules": {
      "post": {
        "operationId": "postTechniciansMeSchedules4",
        "summary": "POST /technicians/me/schedules",
        "tags": [
          "Technicians"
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
    "/technicians/search": {
      "post": {
        "operationId": "postTechniciansSearch4",
        "summary": "POST /technicians/search",
        "tags": [
          "Technicians"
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
    "/technicians/get": {
      "post": {
        "operationId": "postTechniciansGet4",
        "summary": "POST /technicians/get",
        "tags": [
          "Technicians"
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
    "/technicians/home": {
      "post": {
        "operationId": "postTechniciansHome4",
        "summary": "POST /technicians/home",
        "tags": [
          "Technicians"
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
    "/exports/{exportId}.csv": {
      "post": {
        "operationId": "postExportsExportIdCsv4",
        "summary": "POST /exports/{exportId}.csv",
        "tags": [
          "Technicians"
        ],
        "parameters": [
          {
            "name": "exportId",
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
    "/": {
      "post": {
        "operationId": "postRoot4",
        "summary": "POST /",
        "tags": [
          "Technicians"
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
    "/technicians/{technicianId}": {
      "get": {
        "operationId": "getTechniciansTechnicianId4",
        "summary": "GET /technicians/{technicianId}",
        "tags": [
          "Technicians"
        ],
        "parameters": [
          {
            "name": "technicianId",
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
      },
      "put": {
        "operationId": "putTechniciansTechnicianId4",
        "summary": "PUT /technicians/{technicianId}",
        "tags": [
          "Technicians"
        ],
        "parameters": [
          {
            "name": "technicianId",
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
      },
      "delete": {
        "operationId": "deleteTechniciansTechnicianId2",
        "summary": "DELETE /technicians/{technicianId}",
        "tags": [
          "Technicians"
        ],
        "parameters": [
          {
            "name": "technicianId",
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
    "/technicians/me": {
      "get": {
        "operationId": "getTechniciansMe2",
        "summary": "GET /technicians/me",
        "tags": [
          "Technicians"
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
      },
      "patch": {
        "operationId": "patchTechniciansMe2",
        "summary": "PATCH /technicians/me",
        "tags": [
          "Technicians"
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
    "x-me": {
      "post": {
        "operationId": "postXMe4",
        "summary": "POST /x-me",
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
