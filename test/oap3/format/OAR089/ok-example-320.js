const SELF = 'https://api.health.example.com/appointments/openapi.yaml';
const ok = { 200: { description: 'Ok' } };
const body = { content: { 'application/json': { schema: { type: 'object' } } } };
const bodies = (names) => Object.fromEntries(names.map((name) => [name, body]));

module.exports = {
  openapi: '3.2.0',
  $self: SELF,
  info: { title: 'Clinic Appointments API', version: '1.3.0' },
  servers: [{ url: 'https://api.health.example.com/appointments/v1' }],
  paths: {
    '/appointments': {
      post: { operationId: 'createAppointment', requestBody: { $ref: '#/components/requestBodies/AppointmentBody' }, responses: ok },
      query: {
        operationId: 'searchAppointments',
        parameters: [{ name: 'filter', in: 'querystring', content: { 'application/x-www-form-urlencoded': { schema: { type: 'object' } } } }],
        requestBody: { $ref: `${SELF}#/components/requestBodies/SearchBody` },
        responses: ok,
      },
      additionalOperations: {
        COPY: { operationId: 'copyAppointment', requestBody: { $ref: 'https://specs.health.example.com/shared.yaml#/components/requestBodies/CopyBody' }, responses: ok },
      },
    },
    '/appointments/{appointmentId}': { $ref: '#/components/pathItems/Appointment' },
    '/clinics': { put: { operationId: 'replaceClinic', requestBody: { $ref: `${SELF}#/components/requestBodies/selfChainBody` }, responses: ok } },
  },
  webhooks: {
    appointmentReminder: {
      additionalOperations: { NOTIFY: { operationId: 'reminderNotify', requestBody: { $ref: '#/components/requestBodies/ReminderBody' }, responses: ok } },
    },
  },
  components: {
    mediaTypes: { Appointment: { $ref: '#/components/mediaTypes/AppointmentJson' }, AppointmentJson: { schema: { type: 'object' } } },
    requestBodies: {
      ...bodies(['AppointmentBody', 'SearchBody', 'ReminderBody', 'PatchBody', 'clinicBody']),
      selfChainBody: { $ref: `${SELF}#/components/requestBodies/clinicBody` },
      inlineMedia: { content: { 'application/json': { $ref: '#/components/mediaTypes/Appointment' } } },
    },
    pathItems: { Appointment: { patch: { operationId: 'patchAppointment', requestBody: { $ref: '#/components/requestBodies/PatchBody' }, responses: ok } } },
  },
};
