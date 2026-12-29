-- Migration: Add admin_users, hostex_settings, and hotel_settings
-- Safe to run on an existing `the_valmont_hotel` database without losing reservations.

USE the_valmont_hotel;

-- 1. Admin Users Table (PMS & Channel Manager Authentication)
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('Super Admin', 'Front Office', 'Manager') NOT NULL DEFAULT 'Front Office',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO admin_users (name, email, password_hash, role) VALUES
('Valmont Administrator', 'admin@thevalmonthotel.com', SHA2('ValmontAdmin2026!', 256), 'Super Admin'),
('Front Office Desk', 'frontoffice@thevalmonthotel.com', SHA2('ValmontFO2026!', 256), 'Front Office')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  role = VALUES(role);

-- 2. Hostex Channel Manager Settings (Disconnected by default)
CREATE TABLE IF NOT EXISTS hostex_settings (
  id INT PRIMARY KEY DEFAULT 1,
  is_connected TINYINT(1) NOT NULL DEFAULT 0,
  property_id VARCHAR(80) NOT NULL DEFAULT '',
  api_token VARCHAR(150) NOT NULL DEFAULT '',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO hostex_settings (id, is_connected, property_id, api_token) VALUES
(1, 0, '', '')
ON DUPLICATE KEY UPDATE id = VALUES(id);

-- Ensure OTA channels reflect disconnected status if Hostex is not yet connected
UPDATE hostex_channels
SET status = 'Disconnected', two_way_sync = 0, last_sync = 'Not synced'
WHERE id != 'ch-direct'
  AND (SELECT is_connected FROM hostex_settings WHERE id = 1) = 0;

-- 3. Hotel Contact, Address & Social Media Settings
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
ON DUPLICATE KEY UPDATE
  address = VALUES(address);
