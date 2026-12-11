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
      "delete": {
        "operationId": "deleteParcels",
        "summary": "DELETE /parcels",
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
        "operationId": "queryParcelsSearch7",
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
          "operationId": "purgeParcelsSearch7",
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
        "operationId": "queryParcelsParcelIdGet7",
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
          "operationId": "purgeParcelsParcelIdGet7",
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
      "delete": {
        "operationId": "deleteParcelsDeliveries",
        "summary": "DELETE /parcels/deliveries",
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
      "delete": {
        "operationId": "deleteParcelsGet",
        "summary": "DELETE /parcels/get",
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
      "query": {
        "operationId": "queryParcelsGet7",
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
          "operationId": "purgeParcelsGet7",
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
    },
    "/parcels/{parcelId}/delete": {
      "delete": {
        "operationId": "deleteParcelsParcelIdDelete",
        "summary": "DELETE /parcels/{parcelId}/delete",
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
      "delete": {
        "operationId": "deleteParcelDelete",
        "summary": "DELETE /parcel-delete",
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
