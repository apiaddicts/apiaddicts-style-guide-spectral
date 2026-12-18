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
        "operationId": "getInspections",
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
                "operationId": "getCallbacksDelete",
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
        "operationId": "getInspectionsGetawayReports",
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
    "/inspections/{Get}": {
      "get": {
        "operationId": "getInspectionsGet",
        "summary": "GET /inspections/{Get}",
        "tags": [
          "Inspections"
        ],
        "parameters": [
          {
            "name": "Get",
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
      }
    },
    "/inspections/{inspectionId}/Delete": {
      "get": {
        "operationId": "getInspectionsInspectionIdDelete",
        "summary": "GET /inspections/{inspectionId}/Delete",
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
      }
    },
    "/inspections/archive/get": {
      "$ref": "#/components/pathItems/ArchiveItem"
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
          "operationId": "getInspectionsArchive",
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
        "operationId": "getInspectionGet",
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
        "operationId": "getDelete",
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
