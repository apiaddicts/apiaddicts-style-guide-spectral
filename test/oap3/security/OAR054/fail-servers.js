const ok = { 200: { description: 'Vehicle returned' } };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Vehicle Registry API', version: '1.0.0' },
  servers: [
    { url: 'https://api-dev.openfinance.es/api-vehicular/v1/', description: 'Another domain' },
    { url: 'https://apiquality.io/api-vehicular/v1/', description: 'The domain itself, without subdomain' },
    { url: 'https://api.apiquality.io/api-vehicular/v1', description: 'Compliant' },
    { url: 'https://api.apiquality.io.attacker.net/api-vehicular/v1', description: 'Lookalike with a longer domain' },
    { url: 'https://api.apiqualityXio/api-vehicular/v1', description: 'Lookalike without the dot' },
    { url: 'https://reader:secret@api.apiquality.io:8443/api-vehicular/v1?channel=web#top', description: 'User info, port, query and fragment' },
    { url: '//cdn.apiquality.io/api-vehicular/v1', description: 'Protocol-relative' },
    { url: '/api-vehicular/v1', description: 'Relative, without host' },
    { url: 'https://{environment}.apiquality.io/api-vehicular/v1', variables: { environment: { default: 'api' } } },
    { url: 'http://[2001:db8::10]:8080/api-vehicular/v1', description: 'IPv6 host' },
    { url: 'https://api_vehicles.apiquality.io/api-vehicular/v1', description: 'Underscore in the subdomain' },
    { url: 'https:///api-vehicular/v1', description: 'Empty authority' },
    { description: 'Without url' },
    { url: 8443 },
  ],
  paths: {
    '/vehicles/{vehicleId}': {
      servers: [{ url: 'https://legacy.vehicles.example.com/v1' }],
      get: {
        servers: [{ url: 'https://read.vehicles.example.com/v1' }],
        parameters: [{ name: 'vehicleId', in: 'path', required: true, schema: { type: 'string' } }],
        responses: ok,
        callbacks: {
          vehicleMoved: {
            '{$request.query.callbackUrl}': { post: { servers: [{ url: 'https://hooks.partner.example.com' }], responses: { 204: { description: 'Acknowledged' } } } },
          },
        },
      },
    },
  },
};
