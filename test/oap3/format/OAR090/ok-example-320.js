const SELF = 'https://api.health.example.com/appointments/openapi.yaml';
const described = { description: 'Ok' };
const ref = (name) => ({ $ref: `#/components/responses/${name}` });
const responses = (names) => Object.fromEntries(names.map((name) => [name, described]));

module.exports = {
  openapi: '3.2.0',
  $self: SELF,
  info: { title: 'Clinic Appointments API', version: '1.3.0' },
  servers: [{ url: 'https://api.health.example.com/appointments/v1' }],
  paths: {
    '/appointments': {
      get: { operationId: 'listAppointments', responses: { 200: ref('AppointmentListResponse') } },
      query: {
        operationId: 'searchAppointments',
        parameters: [{ name: 'filter', in: 'querystring', content: { 'application/x-www-form-urlencoded': { schema: { type: 'object' } } } }],
        responses: { 200: { $ref: `${SELF}#/components/responses/SearchResponse` } },
      },
      additionalOperations: {
        COPY: { operationId: 'copyAppointment', responses: { 201: { $ref: 'https://specs.health.example.com/shared.yaml#/components/responses/CopyResponse' } } },
      },
    },
    '/appointments/{appointmentId}': { $ref: '#/components/pathItems/Appointment' },
    '/clinics': { get: { operationId: 'getClinic', responses: { 200: { $ref: `${SELF}#/components/responses/selfChainResponse` } } } },
  },
  webhooks: {
    appointmentReminder: { additionalOperations: { NOTIFY: { operationId: 'reminderNotify', responses: { 202: ref('ReminderResponse') } } } },
  },
  components: {
    mediaTypes: { Appointment: { $ref: '#/components/mediaTypes/AppointmentJson' }, AppointmentJson: { schema: { type: 'object' } } },
    responses: {
      ...responses(['AppointmentListResponse', 'SearchResponse', 'ReminderResponse', 'PatchedResponse', 'clinicResponse']),
      selfChainResponse: { $ref: `${SELF}#/components/responses/clinicResponse` },
      inlineMedia: { description: 'Appointment', content: { 'application/json': { $ref: '#/components/mediaTypes/Appointment' } } },
    },
    pathItems: { Appointment: { patch: { operationId: 'patchAppointment', responses: { 200: ref('PatchedResponse') } } } },
  },
};
