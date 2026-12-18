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
      post: { operationId: 'createAppointment', requestBody: { $ref: '#/components/requestBodies/AppointmentRequest' }, responses: ok },
      query: { operationId: 'searchAppointments', requestBody: { $ref: '#/components/requestBodies/SearchFilters' }, responses: ok },
      additionalOperations: {
        COPY: { operationId: 'copyAppointment', requestBody: { $ref: `${SELF}#/components/requestBodies/CopyTarget` }, responses: ok },
        PURGE: { operationId: 'purgeAppointments', requestBody: { $ref: '#/components/requestBodies/PurgeReasonBody' }, responses: ok },
      },
    },
    '/appointments/{appointmentId}/cancel': {
      post: {
        operationId: 'cancelAppointment',
        requestBody: { $ref: '#/components/requestBodies/CancelBody' },
        responses: ok,
        callbacks: {
          cancelled: {
            '{$request.body#/callbackUrl}': {
              query: { operationId: 'cancelledQuery', requestBody: { $ref: '#/components/requestBodies/CallbackFilter' }, responses: ok },
              additionalOperations: {
                NOTIFY: { operationId: 'cancelledNotify', requestBody: { $ref: '#/components/requestBodies/NotifyChannel' }, responses: ok },
              },
            },
          },
        },
      },
    },
    '/appointments/{appointmentId}': { $ref: '#/components/pathItems/Appointment' },
    '/clinics': { put: { operationId: 'replaceClinic', requestBody: { $ref: `${SELF}#/x-shared-bodies/hopBody` }, responses: ok } },
  },
  'x-shared-bodies': { hopBody: { $ref: '#/components/requestBodies/hopTarget' } },
  webhooks: {
    appointmentReminder: {
      post: { operationId: 'appointmentReminder', requestBody: { $ref: '#/components/requestBodies/ReminderChannel' }, responses: ok },
      additionalOperations: {
        NOTIFY: { operationId: 'reminderNotify', requestBody: { $ref: '#/components/requestBodies/ReminderSignature' }, responses: ok },
      },
    },
  },
  components: {
    requestBodies: {
      ...bodies(['AppointmentRequest', 'SearchFilters', 'CopyTarget', 'PurgeReasonBody', 'CancelBody', 'CallbackFilter', 'NotifyChannel']),
      ...bodies(['hopTarget', 'ReminderChannel', 'ReminderSignature', 'AppointmentPatch', 'HistoryFilter', 'aliasTarget']),
      alias: { $ref: `${SELF}#/components/requestBodies/aliasTarget` },
      selfChainBody: { $ref: `${SELF}#/x-shared-bodies/hopBody` },
    },
    pathItems: {
      Appointment: {
        patch: { operationId: 'patchAppointment', requestBody: { $ref: '#/components/requestBodies/AppointmentPatch' }, responses: ok },
        query: { operationId: 'appointmentHistory', requestBody: { $ref: '#/components/requestBodies/HistoryFilter' }, responses: ok },
      },
    },
  },
};
