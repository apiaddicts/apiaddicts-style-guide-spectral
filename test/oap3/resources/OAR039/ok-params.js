const response = (code) => ({ description: `Status ${code}` });

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Clinic Appointments API', version: '2.7.0' },
  servers: [{ url: 'https://api.clinic.example.com/appointments/v2' }],
  paths: {
    '/patients': {
      get: { summary: 'GET /patients', responses: { '200': response('200'), '400': response('400'), '500': response('500'), '503': response('503'), '2XX': response('2XX') } },
      post: { summary: 'POST /patients', responses: { '201': response('201'), '400': response('400'), '415': response('415'), '500': response('500'), '503': response('503') } },
      options: { summary: 'OPTIONS /patients' },
    },
    '/patients/{patientId}': {
      get: { summary: 'GET /patients/{patientId}', responses: { '200': response('200'), '400': response('400'), '500': response('500'), '404': response('404'), '503': response('503') } },
      put: { summary: 'PUT /patients/{patientId}', responses: { '200': response('200'), '404': response('404'), '400': response('400'), '415': response('415'), '500': response('500'), '503': response('503') } },
      delete: { summary: 'DELETE /patients/{patientId}', responses: { '204': response('204'), '400': response('400'), '404': response('404'), '500': response('500'), '503': response('503'), '200': response('200') } },
      patch: { summary: 'PATCH /patients/{patientId}', responses: { '200': response('200'), '400': response('400'), '404': response('404'), '415': response('415'), '500': response('500'), '503': response('503') } },
    },
    '/patients/{patientId}/visits': {
      get: { summary: 'GET /patients/{patientId}/visits', responses: { '206': response('206'), '400': response('400'), '500': response('500'), '503': response('503'), '404': { $ref: '#/components/responses/NotFound' } } },
      post: { summary: 'POST /patients/{patientId}/visits', responses: { '202': response('202'), '400': response('400'), '415': response('415'), '500': response('500'), '503': response('503'), '404': { $ref: '#/components/responses/NotFound' } } },
    },
    '/patients/{patientId}/visits/{visitId}': {
      head: { summary: 'HEAD /patients/{patientId}/visits/{visitId}', responses: { '200': response('200') } },
    },
    '/patients/get': {
      post: { summary: 'POST /patients/get', responses: { '200': response('200'), '400': response('400'), '404': response('404'), '415': response('415'), '500': response('500'), '503': response('503') } },
    },
    '/status': {
      get: { summary: 'GET /status', responses: { '200': response('200') } },
    },
    '/health': {
      get: { summary: 'GET /health', responses: { '200': response('200'), '400': response('400'), '500': response('500'), '503': response('503') } },
    },
    '/reports/{reportId}/files/{fileId}/pages/{pageId}/lines/{lineId}': {
      get: { summary: 'GET /reports/{reportId}/files/{fileId}/pages/{pageId}/lines/{lineId}', responses: { '200': response('200') } },
    },
    'x-legacy-routes': { get: { responses: { 200: response('200') } } },
  },
  components: { responses: { NotFound: { description: 'Not found' } } },
};
