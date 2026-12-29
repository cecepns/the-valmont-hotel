CREATE DATABASE IF NOT EXISTS the_valmont_hotel
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE the_valmont_hotel;

-- 1. Room Categories / Types (Public Website + Booking Engine + Admin Content)
CREATE TABLE IF NOT EXISTS room_types (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  badge VARCHAR(80) DEFAULT 'Luxury',
  size VARCHAR(40) NOT NULL,
  max_guests INT NOT NULL DEFAULT 2,
  bed_type VARCHAR(120) NOT NULL,
  view_type VARCHAR(150) NOT NULL,
  price_per_night DECIMAL(12, 0) NOT NULL,
  original_price DECIMAL(12, 0) NOT NULL,
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  images JSON NOT NULL,
  amenities JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Individual Room Units (Housekeeping + Tape Chart Calendar)
CREATE TABLE IF NOT EXISTS room_units (
  id VARCHAR(32) PRIMARY KEY,
  room_number VARCHAR(16) NOT NULL UNIQUE,
  type_id VARCHAR(64) NOT NULL,
  type_name VARCHAR(120) NOT NULL,
  floor INT NOT NULL DEFAULT 1,
  rate DECIMAL(12, 0) NOT NULL,
  status ENUM('Clean', 'Occupied', 'Dirty', 'Maintenance') NOT NULL DEFAULT 'Clean',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_room_unit_type FOREIGN KEY (type_id) REFERENCES room_types(id) ON DELETE CASCADE
);

-- 3. Special Offers & Promo Codes
CREATE TABLE IF NOT EXISTS offers (
  id VARCHAR(64) PRIMARY KEY,
  code VARCHAR(40) NOT NULL UNIQUE,
  badge VARCHAR(60) NOT NULL,
  title VARCHAR(150) NOT NULL,
  subtitle VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(255) NOT NULL,
  valid_until VARCHAR(120) NOT NULL,
  recommended_room VARCHAR(64) NOT NULL,
  discount_percent INT NOT NULL DEFAULT 10,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Reservations (Direct Website Booking + Admin PMS + Hostex OTA)
CREATE TABLE IF NOT EXISTS reservations (
  id VARCHAR(32) PRIMARY KEY,
  guest_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(60) NOT NULL,
  room_unit VARCHAR(16) NOT NULL,
  room_type VARCHAR(120) NOT NULL,
  channel VARCHAR(60) NOT NULL DEFAULT 'Direct',
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INT NOT NULL DEFAULT 2,
  rooms_count INT NOT NULL DEFAULT 1,
  promo_code VARCHAR(40) DEFAULT '',
  addons JSON NULL,
  total DECIMAL(14, 0) NOT NULL,
  status ENUM('Confirmed', 'Checked In', 'Pending', 'Checked Out', 'Cancelled') NOT NULL DEFAULT 'Confirmed',
  arrival_time VARCHAR(80) DEFAULT '14:00 - 16:00 WIB',
  special_request TEXT NULL,
  synced_via_hostex TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 5. Hostex Channel Manager Settings
CREATE TABLE IF NOT EXISTS hostex_settings (
  id INT PRIMARY KEY DEFAULT 1,
  is_connected TINYINT(1) NOT NULL DEFAULT 0,
  property_id VARCHAR(80) NOT NULL DEFAULT '',
  api_token VARCHAR(150) NOT NULL DEFAULT '',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 6. Hostex Channel Manager Connections
CREATE TABLE IF NOT EXISTS hostex_channels (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  hostex_listing_id VARCHAR(80) NOT NULL,
  mapped_rooms INT NOT NULL DEFAULT 9,
  commission VARCHAR(20) NOT NULL DEFAULT '15%',
  status VARCHAR(40) NOT NULL DEFAULT 'Connected',
  two_way_sync TINYINT(1) NOT NULL DEFAULT 1,
  last_sync VARCHAR(80) NOT NULL DEFAULT 'Just now',
  bookings_this_month INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 6. Hostex Synchronization Logs
CREATE TABLE IF NOT EXISTS hostex_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  time_label VARCHAR(20) NOT NULL,
  channel VARCHAR(100) NOT NULL,
  event TEXT NOT NULL,
  log_type VARCHAR(30) NOT NULL DEFAULT 'success',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Contact & Event Inquiries
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(60) DEFAULT '',
  subject VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('New', 'Replied', 'Archived') NOT NULL DEFAULT 'New',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Newsletter Subscribers
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(150) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. Admin Users (PMS & Channel Manager Authentication)
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('Super Admin', 'Front Office', 'Manager') NOT NULL DEFAULT 'Front Office',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. Hotel Contact, Address & Social Media Settings
CREATE TABLE IF NOT EXISTS hotel_settings (
  id INT PRIMARY KEY DEFAULT 1,
  address TEXT NOT NULL,
  phone VARCHAR(60) NOT NULL,
  whatsapp VARCHAR(60) NOT NULL,
  email VARCHAR(150) NOT NULL,
  events_email VARCHAR(150) NOT NULL,
  check_in_time VARCHAR(40) NOT NULL DEFAULT '14:00 WIB',
  check_out_time VARCHAR(40) NOT NULL DEFAULT '12:00 WIB',
  instagram_url VARCHAR(255) NOT NULL DEFAULT '',
  facebook_url VARCHAR(255) NOT NULL DEFAULT '',
  tiktok_url VARCHAR(255) NOT NULL DEFAULT '',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================================
-- SEED DATA
-- ============================================================================

INSERT INTO room_types (
  id, name, category, badge, size, max_guests, bed_type, view_type,
  price_per_night, original_price, short_description, description, images, amenities
) VALUES
(
  'superior-room',
  'Superior Room',
  'Rooms',
  'Guest Favorite',
  '28 m²',
  2,
  '1 Queen Bed or 2 Twin Beds',
  'City & Highland View',
  850000,
  1050000,
  'Warm timber accents, plush Egyptian cotton bedding, and serene neoclassical detailing designed for effortless rest.',
  'Our Superior Room offers an inviting sanctuary tailored for both business and leisure travelers. Thoughtfully appointed with warm acoustic paneling, ambient cove lighting, a dedicated work desk, and a sleek marble-finished bathroom with rain shower.',
  JSON_ARRAY('/images/superior/superior-1.jpeg','/images/superior/superior-2.jpeg','/images/superior/superior-3.jpeg','/images/superior/superior-4.jpeg','/images/bathroom/bathroom-1.jpeg'),
  JSON_ARRAY('High-Speed Wi-Fi','50" Smart LED TV','Walk-in Rain Shower','Artisanal Coffee & Tea','In-Room Safe','Individual Climate Control','Complimentary Breakfast for 2','24-Hour Room Service')
),
(
  'executive-deluxe',
  'Executive Deluxe Room',
  'Deluxe',
  'Best Value',
  '36 m²',
  3,
  '1 King Bed + Lounge Corner',
  'Panoramic City & Mountain View',
  1250000,
  1500000,
  'Expanded living comfort with classic French molding, elevated lounge seating, and sweeping highland sunlight.',
  'Designed for travelers who appreciate extra space and elevated tranquility, the Executive Deluxe Room features refined wall moldings, a plush King bed, an executive seating alcove, and premium marble bath amenities.',
  JSON_ARRAY('/images/deluxe/deluxe-1.jpeg','/images/deluxe/deluxe-2.jpeg','/images/deluxe/deluxe-3.jpeg','/images/bathroom/bathroom-2.jpeg','/images/bathroom/bathroom-3.jpeg'),
  JSON_ARRAY('High-Speed Wi-Fi','55" Smart LED TV','Private Lounge Corner','Luxury Marble Bathroom','Espresso Machine & Minibar','Plush Bathrobes & Slippers','Complimentary Breakfast for 2','Late Check-Out Priority')
),
(
  'valmont-suite',
  'Valmont Suite Room',
  'Suites',
  'Signature Suite',
  '52 m²',
  4,
  '1 King Bed + Private Balcony',
  'Direct Mountain View & Juliet Balcony',
  2150000,
  2600000,
  'Our crown jewel featuring wrought-iron balconies opening directly to iconic mountain vistas and bespoke luxury finishes.',
  'Indulge in the pinnacle of The Valmont Hotel. The signature Valmont Suite pairs classical wrought-iron French balcony doors with unobstructed mountain panoramas, a generous separate living lounge, spa-inspired marble bathroom, and personalized VIP turndown service.',
  JSON_ARRAY('/images/suite/suite-1.jpeg','/images/suite/suite-2.jpeg','/images/suite/suite-3.jpeg','/images/suite/suite-4.jpeg','/images/bathroom/bathroom-4.jpeg','/images/bathroom/bathroom-5.jpeg'),
  JSON_ARRAY('Private Mountain-View Balcony','Separate Living Lounge','65" 4K Smart TV','Deep Marble Spa Bath & Rain Shower','Welcome Fruit & Patisserie','Complimentary Rooftop Sunset Drink','Complimentary Breakfast for 2','Dedicated Concierge & Valet')
)
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO room_units (id, room_number, type_id, type_name, floor, rate, status) VALUES
('u-101', '101', 'superior-room', 'Superior Room', 1, 850000, 'Occupied'),
('u-102', '102', 'superior-room', 'Superior Room', 1, 850000, 'Clean'),
('u-103', '103', 'superior-room', 'Superior Room', 1, 850000, 'Occupied'),
('u-104', '104', 'superior-room', 'Superior Room', 1, 850000, 'Dirty'),
('u-201', '201', 'executive-deluxe', 'Executive Deluxe Room', 2, 1250000, 'Occupied'),
('u-202', '202', 'executive-deluxe', 'Executive Deluxe Room', 2, 1250000, 'Clean'),
('u-203', '203', 'executive-deluxe', 'Executive Deluxe Room', 2, 1250000, 'Occupied'),
('u-301', '301', 'valmont-suite', 'Valmont Suite Room', 3, 2150000, 'Occupied'),
('u-302', '302', 'valmont-suite', 'Valmont Suite Room', 3, 2150000, 'Maintenance')
ON DUPLICATE KEY UPDATE status = VALUES(status);

INSERT INTO offers (id, code, badge, title, subtitle, description, image, valid_until, recommended_room, discount_percent, is_active) VALUES
('early-bird', 'VALMONT15', 'Save 15%', 'Highland Early Escape', 'Book 14 days in advance & enjoy exclusive savings', 'Plan ahead and receive 15% off our Best Flexible Rate, complimentary buffet breakfast for two, and priority room upgrade subject to availability.', '/images/building/building-day-2.jpeg', 'Valid for stays through Dec 2026', 'executive-deluxe', 15, 1),
('suite-romance', 'SUITEVIP', 'Honeymoon & Suite', 'Valmont Suite Mountain Retreat', 'Curated luxury for couples & special occasions', 'Stay in our signature Valmont Suite with welcome patisserie, complimentary sunset drinks at the Sky Terrace, and late check-out until 14:00 WIB.', '/images/suite/suite-2.jpeg', 'Includes Rooftop Sunset Experience', 'valmont-suite', 10, 1),
('business-stay', 'EXECBIZ', 'Corporate', 'Executive Business Privilege', 'Seamless productivity with refined comfort', 'Includes high-speed dedicated Wi-Fi, complimentary pressing for 2 garments per stay, express check-in, and 15% off dining at Le Valmont.', '/images/lobby/lobby-4.jpeg', 'Available Sunday – Thursday', 'superior-room', 10, 1)
ON DUPLICATE KEY UPDATE title = VALUES(title);

INSERT INTO reservations (id, guest_name, email, phone, room_unit, room_type, channel, check_in, check_out, guests, rooms_count, promo_code, total, status, synced_via_hostex) VALUES
('VLM-90124', 'Nadia Kusuma', 'nadia@example.com', '+62 812 8899 1001', '301', 'Valmont Suite Room', 'Direct', DATE_SUB(CURDATE(), INTERVAL 1 DAY), DATE_ADD(CURDATE(), INTERVAL 3 DAY), 2, 1, '', 8600000, 'Checked In', 1),
('VLM-90125', 'Daniel Hartono', 'daniel.h@example.com', '+62 811 2233 4455', '101', 'Superior Room', 'Booking.com', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 2 DAY), 2, 1, '', 1700000, 'Checked In', 1),
('VLM-90126', 'Sarah Jenkins', 'sarah.j@example.com', '+61 412 334 556', '201', 'Executive Deluxe Room', 'Airbnb', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 4 DAY), 2, 1, '', 5000000, 'Checked In', 1),
('VLM-90127', 'Hendra Wijaya', 'hendra.w@example.com', '+62 813 7766 5544', '103', 'Superior Room', 'Traveloka', DATE_SUB(CURDATE(), INTERVAL 2 DAY), DATE_ADD(CURDATE(), INTERVAL 1 DAY), 1, 1, '', 2550000, 'Checked In', 1),
('VLM-90128', 'Alya & Farhan', 'alya.f@example.com', '+62 815 9988 7766', '203', 'Executive Deluxe Room', 'Agoda', DATE_ADD(CURDATE(), INTERVAL 1 DAY), DATE_ADD(CURDATE(), INTERVAL 5 DAY), 2, 1, '', 5000000, 'Confirmed', 1),
('VLM-90129', 'Michael Tan', 'michael.t@example.com', '+65 9123 4567', '102', 'Superior Room', 'Booking.com', DATE_ADD(CURDATE(), INTERVAL 2 DAY), DATE_ADD(CURDATE(), INTERVAL 6 DAY), 2, 1, '', 3400000, 'Confirmed', 1),
('VLM-90130', 'Rina Marlina', 'rina.m@example.com', '+62 812 3344 5566', '202', 'Executive Deluxe Room', 'Direct', DATE_ADD(CURDATE(), INTERVAL 3 DAY), DATE_ADD(CURDATE(), INTERVAL 6 DAY), 3, 1, 'VALMONT15', 3750000, 'Confirmed', 1),
('VLM-90131', 'Kenji Takahashi', 'kenji@example.jp', '+81 90 1234 5678', '301', 'Valmont Suite Room', 'Booking.com', DATE_ADD(CURDATE(), INTERVAL 4 DAY), DATE_ADD(CURDATE(), INTERVAL 8 DAY), 2, 1, '', 8600000, 'Confirmed', 1),
('VLM-90132', 'Dewi Sartika', 'dewi.s@example.com', '+62 817 6655 4433', '104', 'Superior Room', 'Traveloka', DATE_ADD(CURDATE(), INTERVAL 1 DAY), DATE_ADD(CURDATE(), INTERVAL 3 DAY), 2, 1, '', 1700000, 'Pending', 1),
('VLM-90133', 'Marcus Vance', 'marcus@example.com', '+1 415 555 0198', '201', 'Executive Deluxe Room', 'Airbnb', DATE_ADD(CURDATE(), INTERVAL 5 DAY), DATE_ADD(CURDATE(), INTERVAL 9 DAY), 2, 1, '', 5000000, 'Confirmed', 1),
('VLM-90134', 'Putri Ananda', 'putri@example.com', '+62 818 4433 2211', '101', 'Superior Room', 'Direct', DATE_ADD(CURDATE(), INTERVAL 3 DAY), DATE_ADD(CURDATE(), INTERVAL 5 DAY), 1, 1, '', 1700000, 'Confirmed', 1),
('VLM-90135', 'Budi Santoso', 'budi.s@example.com', '+62 819 1122 3344', '202', 'Executive Deluxe Room', 'Agoda', DATE_SUB(CURDATE(), INTERVAL 4 DAY), DATE_SUB(CURDATE(), INTERVAL 1 DAY), 2, 1, '', 3750000, 'Checked Out', 1)
ON DUPLICATE KEY UPDATE status = VALUES(status);

INSERT INTO hostex_settings (id, is_connected, property_id, api_token) VALUES
(1, 0, '', '')
ON DUPLICATE KEY UPDATE id = VALUES(id);

INSERT INTO hostex_channels (id, name, hostex_listing_id, mapped_rooms, commission, status, two_way_sync, last_sync, bookings_this_month) VALUES
('ch-booking', 'Booking.com', 'HX-BDC-88412', 9, '15%', 'Disconnected', 0, 'Not synced', 42),
('ch-agoda', 'Agoda', 'HX-AGD-33109', 9, '15%', 'Disconnected', 0, 'Not synced', 28),
('ch-airbnb', 'Airbnb', 'HX-ABB-51204', 5, '14%', 'Disconnected', 0, 'Not synced', 19),
('ch-traveloka', 'Traveloka', 'HX-TVK-77210', 9, '15%', 'Disconnected', 0, 'Not synced', 34),
('ch-direct', 'Direct Website (thevalmonthotel.com)', 'HX-DIR-00101', 9, '0%', 'Connected', 1, 'Real-time', 51)
ON DUPLICATE KEY UPDATE last_sync = VALUES(last_sync);

INSERT INTO hostex_logs (time_label, channel, event, log_type) VALUES
('13:06:14', 'Booking.com', 'Reservation #VLM-90131 imported via Hostex Webhook', 'success'),
('13:04:02', 'All Channels', '2-Way Availability Push: 9/9 room units synchronized', 'success'),
('12:58:41', 'Agoda', 'Rate Parity Update: Valmont Suite Room set to Rp 2.150.000', 'info'),
('12:49:10', 'Airbnb', 'iCal & API Calendar Block confirmed for Room 201', 'success');

INSERT INTO admin_users (name, email, password_hash, role) VALUES
('Valmont Administrator', 'admin@thevalmonthotel.com', SHA2('ValmontAdmin2026!', 256), 'Super Admin'),
('Front Office Desk', 'frontoffice@thevalmonthotel.com', SHA2('ValmontFO2026!', 256), 'Front Office')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO hotel_settings (
  id, address, phone, whatsapp, email, events_email,
  check_in_time, check_out_time, instagram_url, facebook_url, tiktok_url
) VALUES (
  1,
  'Jl. Sudirman No. 15, RW 001 RT 002, Kel. Tarok Dipo, Kec. Guguk Panjang (Guguak Panjang), Kota Bukittinggi, Sumatera Barat 26138',
  '+62 752 880 1888',
  '+6281288001888',
  'reservations@thevalmonthotel.com',
  'events@thevalmonthotel.com',
  '14:00 WIB',
  '12:00 WIB',
  'https://instagram.com/thevalmonthotel',
  'https://facebook.com/thevalmonthotel',
  'https://tiktok.com/@thevalmonthotel'
)
ON DUPLICATE KEY UPDATE address = VALUES(address);
