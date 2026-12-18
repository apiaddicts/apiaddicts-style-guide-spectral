module.exports = {
  "openapi": "3.1.0",
  "info": {
    "title": "Building Maintenance API",
    "description": "Inspections and archived reports of the maintained buildings.",
    "version": "2.4.0"
  },
  "servers": [
    {
      "url": "https://api.fieldservice.example.com/field-service/v2"
    }
  ],
  "paths": {
    "/inspections": {
      "get": {
        "operationId": "getInspections2",
        "summary": "GET /inspections",
        "tags": [
          "Inspections"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Resource"
                }
              }
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      },
      "post": {
        "operationId": "createInspection",
        "summary": "POST /inspections",
        "tags": [
          "Inspections"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Resource"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Resource"
                }
              }
            }
          },
          "404": {
            "description": "Not found"
          }
        },
        "callbacks": {
          "inspectionDeleted": {
            "{$request.body#/callbacks/delete}": {
              "get": {
                "operationId": "getCallbacksDelete2",
                "summary": "GET /callbacks/delete",
                "tags": [
                  "Callbacks"
                ],
                "responses": {
                  "200": {
                    "description": "OK",
                    "content": {
                      "application/json": {
                        "schema": {
                          "$ref": "#/components/schemas/Resource"
                        }
                      }
                    }
                  },
                  "404": {
                    "description": "Not found"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/inspections/getaway-reports": {
      "get": {
        "operationId": "getInspectionsGetawayReports2",
        "summary": "GET /inspections/getaway-reports",
        "tags": [
          "Inspections"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Resource"
                }
              }
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/inspections/archive": {
      "$ref": "#/components/pathItems/ArchiveItem"
    },
    "/inspections/{inspectionId}": {
      "get": {
        "operationId": "getInspectionsInspectionId",
        "summary": "GET /inspections/{inspectionId}",
        "tags": [
          "Inspections"
        ],
        "parameters": [
          {
            "name": "inspectionId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Resource"
                }
              }
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      },
      "put": {
        "operationId": "putInspectionsInspectionId",
        "summary": "PUT /inspections/{inspectionId}",
        "tags": [
          "Inspections"
        ],
        "parameters": [
          {
            "name": "inspectionId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Resource"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Resource"
                }
              }
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "/inspections/archive/get": {
      "post": {
        "operationId": "postInspectionsArchiveGet",
        "summary": "POST /inspections/archive/get",
        "tags": [
          "Inspections"
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Resource"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Resource"
                }
              }
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    }
  },
  "components": {
    "schemas": {
      "Resource": {
        "type": [
          "object",
          "null"
        ],
        "required": [
          "id"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "status": {
            "type": [
              "string",
              "null"
            ]
          },
          "notes": {
            "type": [
              "string",
              "null"
            ]
          }
        }
      }
    },
    "pathItems": {
      "ArchiveItem": {
        "get": {
          "operationId": "getInspectionsArchive2",
          "summary": "GET /inspections/archive",
          "tags": [
            "Archive"
          ],
          "responses": {
            "200": {
              "description": "OK",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/Resource"
                  }
                }
              }
            },
            "404": {
              "description": "Not found"
            }
          }
        }
      }
    }
  },
  "webhooks": {
    "inspection-get": {
      "get": {
        "operationId": "getInspectionGet2",
        "summary": "GET /inspection-get",
        "tags": [
          "Webhooks"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Resource"
                }
              }
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    },
    "delete": {
      "get": {
        "operationId": "getDelete2",
        "summary": "GET /delete",
        "tags": [
          "Webhooks"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Resource"
                }
              }
            }
          },
          "404": {
            "description": "Not found"
          }
        }
      }
    }
  }
};
