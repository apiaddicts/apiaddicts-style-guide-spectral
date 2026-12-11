module.exports = {
  "openapi": "3.2.0",
  "info": {
    "title": "Courier Dispatch API",
    "description": "Parcels and deliveries of the courier network.",
    "version": "2.4.0"
  },
  "servers": [
    {
      "url": "https://api.fieldservice.example.com/field-service/v2"
    }
  ],
  "paths": {
    "/parcels": {
      "get": {
        "operationId": "getParcels2",
        "summary": "GET /parcels",
        "tags": [
          "Parcels"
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
    "/parcels/search": {
      "query": {
        "operationId": "queryParcelsSearch2",
        "summary": "QUERY /parcels/search",
        "tags": [
          "Parcels"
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
      "additionalOperations": {
        "PURGE": {
          "operationId": "purgeParcelsSearch2",
          "summary": "PURGE /parcels/search",
          "tags": [
            "Parcels"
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
    },
    "/parcels/{parcelId}/get": {
      "query": {
        "operationId": "queryParcelsParcelIdGet2",
        "summary": "QUERY /parcels/{parcelId}/get",
        "tags": [
          "Parcels"
        ],
        "parameters": [
          {
            "name": "parcelId",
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
      "additionalOperations": {
        "PURGE": {
          "operationId": "purgeParcelsParcelIdGet2",
          "summary": "PURGE /parcels/{parcelId}/get",
          "tags": [
            "Parcels"
          ],
          "parameters": [
            {
              "name": "parcelId",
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
      }
    },
    "/parcels/deliveries": {
      "get": {
        "operationId": "getParcelsDeliveries2",
        "summary": "GET /parcels/deliveries",
        "tags": [
          "Parcels"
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
    "/parcels/get": {
      "post": {
        "operationId": "postParcelsGet",
        "summary": "POST /parcels/get",
        "tags": [
          "Parcels"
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
      "query": {
        "operationId": "queryParcelsGet2",
        "summary": "QUERY /parcels/get",
        "tags": [
          "Parcels"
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
      "additionalOperations": {
        "PURGE": {
          "operationId": "purgeParcelsGet2",
          "summary": "PURGE /parcels/get",
          "tags": [
            "Parcels"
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
    }
  },
  "webhooks": {
    "parcel-delete": {
      "get": {
        "operationId": "getParcelDelete2",
        "summary": "GET /parcel-delete",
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
