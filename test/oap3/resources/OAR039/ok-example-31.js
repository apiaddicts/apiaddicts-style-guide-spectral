const body = { 'application/json': { schema: { type: ['object', 'null'] } } };
const standard = { 400: { description: 'Bad request' }, 404: { description: 'Not found' }, 500: { description: 'Error' }, 503: { description: 'Unavailable' } };

module.exports = {
  openapi: '3.1.0',
  info: { title: 'Telehealth API', version: '1.3.0' },
  servers: [{ url: 'https://api.telehealth.example.com/v1' }],
  paths: {
    '/sessions': {
      get: { responses: { 200: { description: 'Sessions', content: body }, 400: { description: 'Bad request' }, 500: { description: 'Error' }, 503: { description: 'Unavailable' } } },
    },
    '/sessions/{sessionId}': { $ref: '#/components/pathItems/Session' },
    'x-internal-routes': { get: { responses: { 200: { description: 'Extension keys are not paths' } } } },
  },
  webhooks: {
    sessionEnded: { post: { responses: { 200: { description: 'Webhooks are not checked' } } } },
  },
  components: {
    pathItems: {
      Session: { $ref: '#/components/pathItems/SessionBase' },
      SessionBase: {
        get: { responses: { 200: { description: 'Session', content: body }, ...standard } },
      },
      Unused: { get: { responses: { 200: { description: 'Unreferenced path items are not checked' } } } },
    },
  },
};
