export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    PROFILE: "/auth/profile",
  },
  ROOMS: {
    LIST: "/rooms",
    DETAIL: (id) => `/rooms/${id}`,
    AVAILABILITY: "/rooms/availability",
  },
  BOOKINGS: {
    LIST: "/bookings",
    CREATE: "/bookings",
    DETAIL: (id) => `/bookings/${id}`,
  },
  DINING: {
    VENUES: "/dining/venues",
    RESERVE: "/dining/reservations",
  },
  EVENTS: {
    SPACES: "/events/spaces",
    INQUIRY: "/events/inquiries",
  },
  OFFERS: {
    LIST: "/offers",
  },
  SETTINGS: {
    GET: "/settings",
  },
  CONTACT: {
    SEND: "/contact",
    NEWSLETTER: "/newsletter/subscribe",
  },
  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    RESERVATIONS: "/admin/reservations",
    RESERVATION_DETAIL: (id) => `/admin/reservations/${id}`,
    ROOMS_INVENTORY: "/admin/rooms-inventory",
    ROOM_UNIT_DETAIL: (id) => `/admin/rooms-inventory/${id}`,
    ROOM_TYPE_UPDATE: (id) => `/admin/rooms/${id}`,
    OFFER_UPDATE: (id) => `/admin/offers/${id}`,
    SETTINGS_UPDATE: "/admin/settings",
    INQUIRIES: "/admin/inquiries",
    UPLOAD: "/admin/upload",
  },
  HOSTEX: {
    STATUS: "/integrations/hostex/status",
    CONNECT: "/integrations/hostex/connect",
    DISCONNECT: "/integrations/hostex/disconnect",
    SYNC_ALL: "/integrations/hostex/sync",
    SYNC_CHANNEL: (channelId) => `/integrations/hostex/channels/${channelId}/sync`,
    UPDATE_CHANNEL: (channelId) => `/integrations/hostex/channels/${channelId}`,
    WEBHOOK: "/integrations/hostex/webhook",
    LOGS: "/integrations/hostex/logs",
  },
};
