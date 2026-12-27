export const ROOM_UNITS = [
  { id: "u-101", number: "101", typeId: "superior-room", typeName: "Superior Room", floor: 1, rate: 850000, status: "Occupied" },
  { id: "u-102", number: "102", typeId: "superior-room", typeName: "Superior Room", floor: 1, rate: 850000, status: "Clean" },
  { id: "u-103", number: "103", typeId: "superior-room", typeName: "Superior Room", floor: 1, rate: 850000, status: "Occupied" },
  { id: "u-104", number: "104", typeId: "superior-room", typeName: "Superior Room", floor: 1, rate: 850000, status: "Dirty" },
  { id: "u-201", number: "201", typeId: "executive-deluxe", typeName: "Executive Deluxe", floor: 2, rate: 1250000, status: "Occupied" },
  { id: "u-202", number: "202", typeId: "executive-deluxe", typeName: "Executive Deluxe", floor: 2, rate: 1250000, status: "Clean" },
  { id: "u-203", number: "203", typeId: "executive-deluxe", typeName: "Executive Deluxe", floor: 2, rate: 1250000, status: "Occupied" },
  { id: "u-301", number: "301", typeId: "valmont-suite", typeName: "Valmont Suite", floor: 3, rate: 2150000, status: "Occupied" },
  { id: "u-302", number: "302", typeId: "valmont-suite", typeName: "Valmont Suite", floor: 3, rate: 2150000, status: "Maintenance" },
];

export const CHANNEL_COLORS = {
  Direct: { bg: "bg-valmont-burgundy", text: "text-white", badge: "bg-valmont-burgundy/10 text-valmont-burgundy" },
  "Booking.com": { bg: "bg-[#003580]", text: "text-white", badge: "bg-blue-100 text-[#003580]" },
  Agoda: { bg: "bg-emerald-700", text: "text-white", badge: "bg-emerald-100 text-emerald-800" },
  Airbnb: { bg: "bg-[#FF5A5F]", text: "text-white", badge: "bg-rose-100 text-rose-700" },
  Traveloka: { bg: "bg-sky-600", text: "text-white", badge: "bg-sky-100 text-sky-800" },
};

function offsetDate(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export const INITIAL_RESERVATIONS = [
  { id: "VLM-90124", guestName: "Nadia Kusuma", email: "nadia@example.com", phone: "+62 812 8899 1001", roomUnit: "301", roomType: "Valmont Suite", channel: "Direct", checkIn: offsetDate(-1), checkOut: offsetDate(3), guests: 2, total: 8600000, status: "Checked In", syncedViaHostex: true },
  { id: "VLM-90125", guestName: "Daniel Hartono", email: "daniel.h@example.com", phone: "+62 811 2233 4455", roomUnit: "101", roomType: "Superior Room", channel: "Booking.com", checkIn: offsetDate(0), checkOut: offsetDate(2), guests: 2, total: 1700000, status: "Checked In", syncedViaHostex: true },
  { id: "VLM-90126", guestName: "Sarah Jenkins", email: "sarah.j@example.com", phone: "+61 412 334 556", roomUnit: "201", roomType: "Executive Deluxe", channel: "Airbnb", checkIn: offsetDate(0), checkOut: offsetDate(4), guests: 2, total: 5000000, status: "Checked In", syncedViaHostex: true },
  { id: "VLM-90127", guestName: "Hendra Wijaya", email: "hendra.w@example.com", phone: "+62 813 7766 5544", roomUnit: "103", roomType: "Superior Room", channel: "Traveloka", checkIn: offsetDate(-2), checkOut: offsetDate(1), guests: 1, total: 2550000, status: "Checked In", syncedViaHostex: true },
  { id: "VLM-90128", guestName: "Alya & Farhan", email: "alya.f@example.com", phone: "+62 815 9988 7766", roomUnit: "203", roomType: "Executive Deluxe", channel: "Agoda", checkIn: offsetDate(1), checkOut: offsetDate(5), guests: 2, total: 5000000, status: "Confirmed", syncedViaHostex: true },
  { id: "VLM-90129", guestName: "Michael Tan", email: "michael.t@example.com", phone: "+65 9123 4567", roomUnit: "102", roomType: "Superior Room", channel: "Booking.com", checkIn: offsetDate(2), checkOut: offsetDate(6), guests: 2, total: 3400000, status: "Confirmed", syncedViaHostex: true },
  { id: "VLM-90130", guestName: "Rina Marlina", email: "rina.m@example.com", phone: "+62 812 3344 5566", roomUnit: "202", roomType: "Executive Deluxe", channel: "Direct", checkIn: offsetDate(3), checkOut: offsetDate(6), guests: 3, total: 3750000, status: "Confirmed", syncedViaHostex: true },
  { id: "VLM-90131", guestName: "Kenji Takahashi", email: "kenji@example.jp", phone: "+81 90 1234 5678", roomUnit: "301", roomType: "Valmont Suite", channel: "Booking.com", checkIn: offsetDate(4), checkOut: offsetDate(8), guests: 2, total: 8600000, status: "Confirmed", syncedViaHostex: true },
  { id: "VLM-90132", guestName: "Dewi Sartika", email: "dewi.s@example.com", phone: "+62 817 6655 4433", roomUnit: "104", roomType: "Superior Room", channel: "Traveloka", checkIn: offsetDate(1), checkOut: offsetDate(3), guests: 2, total: 1700000, status: "Pending", syncedViaHostex: true },
  { id: "VLM-90133", guestName: "Marcus Vance", email: "marcus@example.com", phone: "+1 415 555 0198", roomUnit: "201", roomType: "Executive Deluxe", channel: "Airbnb", checkIn: offsetDate(5), checkOut: offsetDate(9), guests: 2, total: 5000000, status: "Confirmed", syncedViaHostex: true },
  { id: "VLM-90134", guestName: "Putri Ananda", email: "putri@example.com", phone: "+62 818 4433 2211", roomUnit: "101", roomType: "Superior Room", channel: "Direct", checkIn: offsetDate(3), checkOut: offsetDate(5), guests: 1, total: 1700000, status: "Confirmed", syncedViaHostex: true },
  { id: "VLM-90135", guestName: "Budi Santoso", email: "budi.s@example.com", phone: "+62 819 1122 3344", roomUnit: "202", roomType: "Executive Deluxe", channel: "Agoda", checkIn: offsetDate(-4), checkOut: offsetDate(-1), guests: 2, total: 3750000, status: "Checked Out", syncedViaHostex: true },
];

export const INITIAL_HOSTEX_CHANNELS = [
  {
    id: "ch-booking",
    name: "Booking.com",
    hostexListingId: "HX-BDC-88412",
    mappedRooms: 9,
    commission: "15%",
    status: "Disconnected",
    twoWaySync: false,
    lastSync: "Not synced",
    bookingsThisMonth: 42,
  },
  {
    id: "ch-agoda",
    name: "Agoda",
    hostexListingId: "HX-AGD-33109",
    mappedRooms: 9,
    commission: "15%",
    status: "Disconnected",
    twoWaySync: false,
    lastSync: "Not synced",
    bookingsThisMonth: 28,
  },
  {
    id: "ch-airbnb",
    name: "Airbnb",
    hostexListingId: "HX-ABB-51204",
    mappedRooms: 5,
    commission: "14%",
    status: "Disconnected",
    twoWaySync: false,
    lastSync: "Not synced",
    bookingsThisMonth: 19,
  },
  {
    id: "ch-traveloka",
    name: "Traveloka",
    hostexListingId: "HX-TVK-77210",
    mappedRooms: 9,
    commission: "15%",
    status: "Disconnected",
    twoWaySync: false,
    lastSync: "Not synced",
    bookingsThisMonth: 34,
  },
  {
    id: "ch-direct",
    name: "Direct Website (thevalmonthotel.com)",
    hostexListingId: "HX-DIR-00101",
    mappedRooms: 9,
    commission: "0%",
    status: "Connected",
    twoWaySync: true,
    lastSync: "Real-time",
    bookingsThisMonth: 51,
  },
];

export const INITIAL_HOSTEX_LOGS = [
  {
    id: "log-1",
    time: "13:06:14",
    channel: "Booking.com",
    event: "Reservation #VLM-90131 imported via Hostex Webhook",
    type: "success",
  },
  {
    id: "log-2",
    time: "13:04:02",
    channel: "All Channels",
    event: "2-Way Availability Push: 9/9 room units synchronized",
    type: "success",
  },
  {
    id: "log-3",
    time: "12:58:41",
    channel: "Agoda",
    event: "Rate Parity Update: Valmont Suite set to Rp 2.150.000",
    type: "info",
  },
  {
    id: "log-4",
    time: "12:49:10",
    channel: "Airbnb",
    event: "iCal & API Calendar Block confirmed for Room 201",
    type: "success",
  },
];
