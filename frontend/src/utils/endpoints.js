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
  CONTACT: {
    SEND: "/contact",
    NEWSLETTER: "/newsletter/subscribe",
  },
};
