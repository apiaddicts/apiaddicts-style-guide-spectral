module.exports = {
  "openapi": "3.1.0",
  "info": {
    "title": "Technician Visits API",
    "description": "Visits of the technicians and their notes.",
    "version": "2.4.0"
  },
  "servers": [
    {
      "url": "https://api.fieldservice.example.com/field-service/v2"
    }
  ],
  "paths": {
    "/visits": {
      "post": {
        "operationId": "createVisit",
        "summary": "POST /visits",
        "tags": [
          "Visits"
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
          "visitClosed": {
            "{$request.body#/callbackUrl}": {
              "post": {
                "operationId": "postCallbacksClosed",
                "summary": "POST /callbacks/closed",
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
          },
          "visitAssigned": {
            "{$request.body#/assignee}/me": {
              "post": {
                "operationId": "postCallbacksMe",
                "summary": "POST /callbacks/me",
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
    "/visits/{visitId}/notes": {
      "post": {
        "operationId": "postVisitsVisitIdNotes",
        "summary": "POST /visits/{visitId}/notes",
        "tags": [
          "Visits"
        ],
        "parameters": [
          {
            "name": "visitId",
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
    "/visits/{visitId}/notes/me/drafts": {
      "post": {
        "operationId": "postVisitsVisitIdNotesMeDrafts",
        "summary": "POST /visits/{visitId}/notes/me/drafts",
        "tags": [
          "Visits"
        ],
        "parameters": [
          {
            "name": "visitId",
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
    "/visits/{visitId}": {
      "$ref": "#/components/pathItems/VisitItem"
    },
    "/visits/me": {
      "post": {
        "operationId": "postVisitsMe",
        "summary": "POST /visits/me",
        "tags": [
          "Visits"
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
      "VisitItem": {
        "post": {
          "operationId": "postVisitsVisitId",
          "summary": "POST /visits/{visitId}",
          "tags": [
            "Visits"
          ],
          "parameters": [
            {
              "name": "visitId",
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
      "VisitReadItem": {
        "get": {
          "operationId": "getVisitsVisitId",
          "summary": "GET /visits/{visitId}",
          "tags": [
            "Visits"
          ],
          "parameters": [
            {
              "name": "visitId",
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
          "operationId": "putVisitsVisitId",
          "summary": "PUT /visits/{visitId}",
          "tags": [
            "Visits"
          ],
          "parameters": [
            {
              "name": "visitId",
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
      }
    }
  },
  "webhooks": {
    "visit-me": {
      "post": {
        "operationId": "postVisitMe",
        "summary": "POST /visit-me",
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
    "{visitId}": {
      "post": {
        "operationId": "postWebhook",
        "summary": "POST /webhook",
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
