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
      "patch": {
        "operationId": "patchInspections2",
        "summary": "PATCH /inspections",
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
              "patch": {
                "operationId": "patchCallbacksDelete2",
                "summary": "PATCH /callbacks/delete",
                "tags": [
                  "Callbacks"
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
          }
        }
      }
    },
    "/inspections/getaway-reports": {
      "patch": {
        "operationId": "patchInspectionsGetawayReports2",
        "summary": "PATCH /inspections/getaway-reports",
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
    },
    "/inspections/archive": {
      "$ref": "#/components/pathItems/ArchiveItem"
    },
    "/inspections/{inspectionId}": {
      "patch": {
        "operationId": "patchInspectionsInspectionId",
        "summary": "PATCH /inspections/{inspectionId}",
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
      },
      "get": {
        "operationId": "getInspectionsInspectionId3",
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
      }
    },
    "/inspections/archive/get": {
      "post": {
        "operationId": "postInspectionsArchiveGet3",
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
        "patch": {
          "operationId": "patchInspectionsArchive2",
          "summary": "PATCH /inspections/archive",
          "tags": [
            "Archive"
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
    }
  },
  "webhooks": {
    "inspection-get": {
      "patch": {
        "operationId": "patchInspectionGet2",
        "summary": "PATCH /inspection-get",
        "tags": [
          "Webhooks"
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
    "delete": {
      "patch": {
        "operationId": "patchDelete2",
        "summary": "PATCH /delete",
        "tags": [
          "Webhooks"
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
  }
};
