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
      get: { operationId: 'listAppointments', responses: { 200: ref('AppointmentList') } },
      query: { operationId: 'searchAppointments', responses: { 200: ref('SearchResult') } },
      additionalOperations: {
        COPY: { operationId: 'copyAppointment', responses: { 201: { $ref: `${SELF}#/components/responses/CopyResult` } } },
        PURGE: { operationId: 'purgeAppointments', responses: { 200: ref('PurgeResponse') } },
      },
    },
    '/appointments/{appointmentId}/cancel': {
      post: {
        operationId: 'cancelAppointment',
        responses: { 200: ref('CancelResponse') },
        callbacks: {
          cancelled: {
            '{$request.body#/callbackUrl}': {
              query: { operationId: 'cancelledQuery', responses: { 200: ref('CallbackResult') } },
              additionalOperations: { NOTIFY: { operationId: 'cancelledNotify', responses: { 202: ref('NotifyAck') } } },
            },
          },
        },
      },
    },
    '/appointments/{appointmentId}': { $ref: '#/components/pathItems/Appointment' },
    '/clinics': { get: { operationId: 'getClinic', responses: { 200: { $ref: `${SELF}#/x-shared-responses/hopResponse` } } } },
  },
  'x-shared-responses': { hopResponse: ref('hopTarget') },
  webhooks: {
    appointmentReminder: {
      post: { operationId: 'appointmentReminder', responses: { 200: ref('ReminderAck') } },
      additionalOperations: { NOTIFY: { operationId: 'reminderNotify', responses: { 202: ref('ReminderReceipt') } } },
    },
  },
  components: {
    responses: {
      ...responses(['AppointmentList', 'SearchResult', 'CopyResult', 'PurgeResponse', 'CancelResponse', 'CallbackResult', 'NotifyAck']),
      ...responses(['hopTarget', 'ReminderAck', 'ReminderReceipt', 'AppointmentPatched', 'HistoryResult', 'aliasTarget']),
      alias: { $ref: `${SELF}#/components/responses/aliasTarget` },
      selfChainResponse: { $ref: `${SELF}#/x-shared-responses/hopResponse` },
    },
    pathItems: {
      Appointment: {
        patch: { operationId: 'patchAppointment', responses: { 200: ref('AppointmentPatched') } },
        query: { operationId: 'appointmentHistory', responses: { 200: ref('HistoryResult') } },
      },
    },
  },
};
