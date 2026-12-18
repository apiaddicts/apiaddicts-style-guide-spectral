module.exports = {
  openapi: '3.0.3',
  info: { title: 'Fleet Telemetry API', version: '3.0.0' },
  servers: [
    { url: 'https://api.apiquality.io/api-telemetry/v3' },
    { url: 'https://telemetry.apiaddicts.org/api-telemetry/v3' },
    { url: 'https://apiaddicts.org/api-telemetry/v3' },
    { url: 'https://*.apiaddicts.org/api-telemetry/v3' },
    { url: 'https://eu-west.fleet.example.com:8443/api-telemetry/v3' },
  ],
  paths: {},
};
