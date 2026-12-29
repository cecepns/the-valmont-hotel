require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const AUTH_SECRET = process.env.JWT_SECRET || "valmont-hotel-pms-secret-2026";

// Ensure upload directory exists
const UPLOAD_DIR = path.join(__dirname, "uploads-the-valmont-hotel");
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use("/uploads", express.static(UPLOAD_DIR));

// Secure Multer configuration for hotel media uploads
const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, UPLOAD_DIR),
  filename: (_, file, cb) => {
    const safeExt = path.extname(file.originalname).toLowerCase();
    cb(null, `valmont-${Date.now()}-${Math.round(Math.random() * 1e6)}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_, file, cb) => {
    const allowed = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error("Only JPG, PNG, and WEBP images are allowed."));
  },
});

// MySQL Connection Pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "the_valmont_hotel",
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true,
});

// ============================================================================
// HELPERS
// ============================================================================

function parsePagination(query) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const rawLimit = parseInt(query.limit, 10) || 10;
  const limit = Math.min(100, Math.max(1, rawLimit));
  const offset = (page - 1) * limit;
  const search = typeof query.search === "string" ? query.search.trim() : "";
  return { page, limit, offset, search };
}

function buildPaginationMeta(page, limit, total) {
  return {
    page,
    limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

function parseJsonField(value, fallback = []) {
  if (Array.isArray(value)) return value;
  if (typeof value === "string") {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }
  return fallback;
}

function formatRoomTypeRow(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    badge: row.badge,
    size: row.size,
    maxGuests: Number(row.max_guests),
    bedType: row.bed_type,
    view: row.view_type,
    pricePerNight: Number(row.price_per_night),
    originalPrice: Number(row.original_price),
    shortDescription: row.short_description,
    description: row.description,
    images: parseJsonField(row.images, []),
    amenities: parseJsonField(row.amenities, []),
  };
}

function formatReservationRow(row) {
  return {
    id: row.id,
    guestName: row.guest_name,
    email: row.email,
    phone: row.phone,
    roomUnit: row.room_unit,
    roomType: row.room_type,
    channel: row.channel,
    checkIn: row.check_in,
    checkOut: row.check_out,
    guests: Number(row.guests),
    roomsCount: Number(row.rooms_count || 1),
    promoCode: row.promo_code || "",
    addons: parseJsonField(row.addons, []),
    total: Number(row.total),
    status: row.status,
    arrivalTime: row.arrival_time || "14:00 - 16:00 WIB",
    specialRequest: row.special_request || "",
    syncedViaHostex: Boolean(row.synced_via_hostex),
    createdAt: row.created_at,
  };
}

function generateBookingCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "VLM-";
  for (let i = 0; i < 6; i += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function calculateNights(checkIn, checkOut) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

async function addHostexLog(channel, event, logType = "success") {
  const now = new Date().toTimeString().slice(0, 8);
  await pool.query(
    "INSERT INTO hostex_logs (time_label, channel, event, log_type) VALUES (?, ?, ?, ?)",
    [now, channel, event, logType]
  );
}

function hashPassword(password) {
  return crypto.createHash("sha256").update(String(password)).digest("hex");
}

function signAuthToken(payload) {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const body = Buffer.from(
    JSON.stringify({ ...payload, exp: Date.now() + 24 * 60 * 60 * 1000 })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(`${header}.${body}`)
    .digest("base64url");
  return `${header}.${body}.${sig}`;
}

function verifyAuthToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [header, body, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(`${header}.${body}`)
    .digest("base64url");
  if (sig !== expectedSig) return null;
  try {
    const decoded = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (decoded.exp && decoded.exp < Date.now()) return null;
    return decoded;
  } catch {
    return null;
  }
}

function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  const user = verifyAuthToken(token);
  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Please sign in to the Admin PMS.",
    });
  }
  req.adminUser = user;
  return next();
}

// ============================================================================
// HEALTH CHECK
// ============================================================================

app.get("/api/health", async (_, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ success: true, status: "ok", database: "connected" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================================
// AUTHENTICATION ENDPOINTS (/api/auth/login & /api/auth/profile)
// ============================================================================

app.post("/api/auth/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const [rows] = await pool.query(
      "SELECT id, name, email, password_hash, role FROM admin_users WHERE email = ?",
      [String(email).trim().toLowerCase()]
    );

    if (!rows.length || rows[0].password_hash !== hashPassword(password)) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const user = {
      id: rows[0].id,
      name: rows[0].name,
      email: rows[0].email,
      role: rows[0].role,
    };
    const token = signAuthToken(user);

    return res.json({
      success: true,
      message: "Login successful.",
      data: { token, user },
    });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/auth/profile", requireAdminAuth, (req, res) => {
  res.json({ success: true, data: req.adminUser });
});

// ============================================================================
// PUBLIC WEBSITE CONTENT ENDPOINTS (Rooms, Offers, Contact, Newsletter)
// ============================================================================

app.get("/api/settings", async (_, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM hotel_settings WHERE id = 1");
    if (!rows.length) {
      return res.json({ success: true, data: null });
    }
    const r = rows[0];
    return res.json({
      success: true,
      data: {
        address: r.address,
        phone: r.phone,
        whatsapp: r.whatsapp,
        email: r.email,
        eventsEmail: r.events_email,
        checkInTime: r.check_in_time,
        checkOutTime: r.check_out_time,
        instagramUrl: r.instagram_url,
        facebookUrl: r.facebook_url,
        tiktokUrl: r.tiktok_url,
      },
    });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/rooms", async (req, res, next) => {
  try {
    const { page, limit, offset, search } = parsePagination(req.query);
    const category = req.query.category ? String(req.query.category).trim() : "";
    const sortBy = ["price_per_night", "name", "max_guests"].includes(req.query.sortBy)
      ? req.query.sortBy
      : "price_per_night";
    const sortOrder = req.query.sortOrder === "DESC" ? "DESC" : "ASC";

    const conditions = [];
    const params = [];

    if (search) {
      conditions.push("(name LIKE ? OR short_description LIKE ? OR bed_type LIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like);
    }
    if (category && category.toUpperCase() !== "ALL") {
      conditions.push("UPPER(category) = UPPER(?)");
      params.push(category);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM room_types ${whereClause}`,
      params
    );

    const [rows] = await pool.query(
      `SELECT * FROM room_types ${whereClause} ORDER BY ${sortBy} ${sortOrder} LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({
      success: true,
      data: rows.map(formatRoomTypeRow),
      pagination: buildPaginationMeta(page, limit, total),
    });
  } catch (err) {
    next(err);
  }
});

app.get("/api/rooms/:id", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM room_types WHERE id = ?", [
      req.params.id,
    ]);
    if (!rows.length) {
      return res.status(404).json({ success: false, message: "Room type not found." });
    }
    return res.json({ success: true, data: formatRoomTypeRow(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

app.put("/api/admin/settings", async (req, res, next) => {
  try {
    const {
      address,
      phone,
      whatsapp,
      email,
      eventsEmail,
      checkInTime,
      checkOutTime,
      instagramUrl,
      facebookUrl,
      tiktokUrl,
    } = req.body;

    if (!address || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Address, phone, and email are required.",
      });
    }

    await pool.query(
      `INSERT INTO hotel_settings (
        id, address, phone, whatsapp, email, events_email,
        check_in_time, check_out_time, instagram_url, facebook_url, tiktok_url
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        address = VALUES(address),
        phone = VALUES(phone),
        whatsapp = VALUES(whatsapp),
        email = VALUES(email),
        events_email = VALUES(events_email),
        check_in_time = VALUES(check_in_time),
        check_out_time = VALUES(check_out_time),
        instagram_url = VALUES(instagram_url),
        facebook_url = VALUES(facebook_url),
        tiktok_url = VALUES(tiktok_url)`,
      [
        String(address).trim(),
        String(phone).trim(),
        String(whatsapp || phone).trim(),
        String(email).trim(),
        String(eventsEmail || email).trim(),
        String(checkInTime || "14:00 WIB").trim(),
        String(checkOutTime || "12:00 WIB").trim(),
        String(instagramUrl || "").trim(),
        String(facebookUrl || "").trim(),
        String(tiktokUrl || "").trim(),
      ]
    );

    return res.json({
      success: true,
      message: "Hotel contact & social media settings updated.",
    });
  } catch (err) {
    return next(err);
  }
});

app.put("/api/admin/rooms/:id", async (req, res, next) => {
  try {
    const { name, badge, pricePerNight, originalPrice, shortDescription, description } =
      req.body;
    const [existing] = await pool.query("SELECT * FROM room_types WHERE id = ?", [
      req.params.id,
    ]);
    if (!existing.length) {
      return res.status(404).json({ success: false, message: "Room type not found." });
    }

    const current = existing[0];
    const nextPrice =
      pricePerNight !== undefined ? Number(pricePerNight) : Number(current.price_per_night);
    const nextOrig =
      originalPrice !== undefined ? Number(originalPrice) : Number(current.original_price);

    await pool.query(
      `UPDATE room_types
       SET name = ?, badge = ?, price_per_night = ?, original_price = ?, short_description = ?, description = ?
       WHERE id = ?`,
      [
        name || current.name,
        badge || current.badge,
        nextPrice,
        nextOrig,
        shortDescription || current.short_description,
        description || current.description,
        req.params.id,
      ]
    );

    await pool.query("UPDATE room_units SET rate = ?, type_name = ? WHERE type_id = ?", [
      nextPrice,
      name || current.name,
      req.params.id,
    ]);

    await addHostexLog(
      "All Channels",
      `Rate Parity Push: ${name || current.name} updated to Rp ${nextPrice.toLocaleString("id-ID")}`,
      "info"
    );

    const [updated] = await pool.query("SELECT * FROM room_types WHERE id = ?", [
      req.params.id,
    ]);
    return res.json({ success: true, data: formatRoomTypeRow(updated[0]) });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/offers", async (req, res, next) => {
  try {
    const { page, limit, offset, search } = parsePagination(req.query);
    const conditions = ["is_active = 1"];
    const params = [];

    if (search) {
      conditions.push("(title LIKE ? OR code LIKE ? OR description LIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    const whereClause = `WHERE ${conditions.join(" AND ")}`;
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM offers ${whereClause}`,
      params
    );
    const [rows] = await pool.query(
      `SELECT * FROM offers ${whereClause} ORDER BY created_at ASC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    const formatted = rows.map((o) => ({
      id: o.id,
      code: o.code,
      badge: o.badge,
      title: o.title,
      subtitle: o.subtitle,
      description: o.description,
      image: o.image,
      validUntil: o.valid_until,
      recommendedRoom: o.recommended_room,
      discountPercent: Number(o.discount_percent),
    }));

    res.json({
      success: true,
      data: formatted,
      pagination: buildPaginationMeta(page, limit, total),
    });
  } catch (err) {
    next(err);
  }
});

app.put("/api/admin/offers/:id", async (req, res, next) => {
  try {
    const { title, badge, subtitle, description, validUntil, discountPercent } = req.body;
    const [existing] = await pool.query("SELECT * FROM offers WHERE id = ?", [
      req.params.id,
    ]);
    if (!existing.length) {
      return res.status(404).json({ success: false, message: "Offer not found." });
    }
    const cur = existing[0];
    await pool.query(
      `UPDATE offers SET title = ?, badge = ?, subtitle = ?, description = ?, valid_until = ?, discount_percent = ? WHERE id = ?`,
      [
        title || cur.title,
        badge || cur.badge,
        subtitle || cur.subtitle,
        description || cur.description,
        validUntil || cur.valid_until,
        discountPercent !== undefined ? Number(discountPercent) : cur.discount_percent,
        req.params.id,
      ]
    );
    return res.json({ success: true, message: "Offer updated." });
  } catch (err) {
    return next(err);
  }
});

app.post("/api/contact", async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ success: false, message: "Name, email, and message are required." });
    }
    const [result] = await pool.query(
      "INSERT INTO contact_inquiries (full_name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)",
      [
        String(name).trim(),
        String(email).trim(),
        phone ? String(phone).trim() : "",
        subject ? String(subject).trim() : "General Concierge",
        String(message).trim(),
      ]
    );
    return res.status(201).json({
      success: true,
      message: "Inquiry received by concierge desk.",
      data: { id: result.insertId },
    });
  } catch (err) {
    return next(err);
  }
});

app.post("/api/newsletter/subscribe", async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email || !String(email).includes("@")) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a valid email address." });
    }
    await pool.query(
      "INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)",
      [String(email).trim().toLowerCase()]
    );
    return res.status(201).json({
      success: true,
      message: "Subscribed to The Valmont Circle.",
    });
  } catch (err) {
    return next(err);
  }
});

// ============================================================================
// PUBLIC BOOKING ENGINE (/booking -> MySQL + Hostex Sync)
// ============================================================================

app.post("/api/bookings", async (req, res, next) => {
  try {
    const {
      roomTypeId,
      checkIn,
      checkOut,
      adults = 2,
      roomsCount = 1,
      promoCode = "",
      addons = [],
      fullName,
      email,
      phone,
      arrivalTime = "14:00 - 16:00 WIB",
      specialRequest = "",
    } = req.body;

    if (!roomTypeId || !checkIn || !checkOut || !fullName || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Missing required booking or guest fields.",
      });
    }

    const [roomRows] = await pool.query("SELECT * FROM room_types WHERE id = ?", [
      roomTypeId,
    ]);
    if (!roomRows.length) {
      return res.status(404).json({ success: false, message: "Selected room not found." });
    }
    const roomType = roomRows[0];

    // Pick an available room unit for this room type (or fallback to first matching unit)
    const [units] = await pool.query(
      `SELECT room_number FROM room_units
       WHERE type_id = ? AND status != 'Maintenance'
       ORDER BY FIELD(status, 'Clean', 'Dirty', 'Occupied'), room_number ASC`,
      [roomTypeId]
    );
    const assignedUnit = units.length ? units[0].room_number : "101";

    const nights = calculateNights(checkIn, checkOut);
    const roomsQty = Math.max(1, Number(roomsCount) || 1);
    const roomSubtotal = Number(roomType.price_per_night) * nights * roomsQty;

    let discountRate = 0;
    const cleanPromo = String(promoCode || "").trim().toUpperCase();
    if (cleanPromo) {
      const [offerRows] = await pool.query(
        "SELECT discount_percent FROM offers WHERE code = ? AND is_active = 1",
        [cleanPromo]
      );
      if (offerRows.length) {
        discountRate = Number(offerRows[0].discount_percent) / 100;
      }
    }

    const ADDON_PRICES = {
      "airport-transfer": 350000,
      "rooftop-sunset": 280000,
      "romantic-setup": 420000,
      "late-checkout": 300000,
    };
    const addonsList = Array.isArray(addons) ? addons : [];
    const addonsTotal = addonsList.reduce(
      (sum, id) => sum + (ADDON_PRICES[id] || 0),
      0
    );

    const discount = Math.round(roomSubtotal * discountRate);
    const taxableBase = roomSubtotal - discount + addonsTotal;
    const taxAndService = Math.round(taxableBase * 0.11);
    const grandTotal = taxableBase + taxAndService;

    const bookingId = generateBookingCode();

    await pool.query(
      `INSERT INTO reservations (
        id, guest_name, email, phone, room_unit, room_type, channel,
        check_in, check_out, guests, rooms_count, promo_code, addons,
        total, status, arrival_time, special_request, synced_via_hostex
      ) VALUES (?, ?, ?, ?, ?, ?, 'Direct', ?, ?, ?, ?, ?, ?, ?, 'Confirmed', ?, ?, 1)`,
      [
        bookingId,
        String(fullName).trim(),
        String(email).trim(),
        String(phone).trim(),
        assignedUnit,
        roomType.name,
        checkIn,
        checkOut,
        Number(adults) || 2,
        roomsQty,
        cleanPromo,
        JSON.stringify(addonsList),
        grandTotal,
        String(arrivalTime),
        String(specialRequest || ""),
      ]
    );

    await pool.query(
      "UPDATE hostex_channels SET bookings_this_month = bookings_this_month + 1, last_sync = 'Just now' WHERE id = 'ch-direct'"
    );
    await addHostexLog(
      "Direct Website",
      `New direct booking #${bookingId} (${roomType.name}, Room ${assignedUnit}) pushed to Hostex`,
      "success"
    );

    const [created] = await pool.query("SELECT * FROM reservations WHERE id = ?", [
      bookingId,
    ]);

    return res.status(201).json({
      success: true,
      message: "Reservation confirmed.",
      data: formatReservationRow(created[0]),
    });
  } catch (err) {
    return next(err);
  }
});

// ============================================================================
// ADMIN PANEL ENDPOINTS (/admin)
// ============================================================================

app.use("/api/admin", requireAdminAuth);
app.use("/api/integrations/hostex", (req, res, next) => {
  if (req.path === "/webhook") return next();
  return requireAdminAuth(req, res, next);
});

app.get("/api/admin/dashboard", async (_, res, next) => {
  try {
    const [units] = await pool.query(
      "SELECT id, room_number AS number, type_id AS typeId, type_name AS typeName, floor, rate, status FROM room_units ORDER BY room_number ASC"
    );
    const [resRows] = await pool.query(
      "SELECT * FROM reservations ORDER BY created_at DESC"
    );
    const [chRows] = await pool.query("SELECT * FROM hostex_channels ORDER BY id ASC");

    const reservations = resRows.map(formatReservationRow);
    const channels = chRows.map((c) => ({
      id: c.id,
      name: c.name,
      hostexListingId: c.hostex_listing_id,
      mappedRooms: Number(c.mapped_rooms),
      commission: c.commission,
      status: c.status,
      twoWaySync: Boolean(c.two_way_sync),
      lastSync: c.last_sync,
      bookingsThisMonth: Number(c.bookings_this_month),
    }));

    const occupiedCount = units.filter((u) => u.status === "Occupied").length;
    const occupancyRate = units.length
      ? Math.round((occupiedCount / units.length) * 100)
      : 0;
    const projectedRevenue = reservations
      .filter((r) => r.status !== "Cancelled")
      .reduce((sum, r) => sum + r.total, 0);

    res.json({
      success: true,
      data: {
        occupancyRate,
        occupiedCount,
        totalUnits: units.length,
        activeReservations: reservations.filter((r) => r.status !== "Cancelled").length,
        projectedRevenue,
        reservations,
        roomUnits: units.map((u) => ({ ...u, rate: Number(u.rate) })),
        channels,
      },
    });
  } catch (err) {
    next(err);
  }
});

app.get("/api/admin/reservations", async (req, res, next) => {
  try {
    const { page, limit, offset, search } = parsePagination(req.query);
    const channel = req.query.channel ? String(req.query.channel).trim() : "";
    const status = req.query.status ? String(req.query.status).trim() : "";
    const sortBy = ["check_in", "total", "created_at", "guest_name"].includes(
      req.query.sortBy
    )
      ? req.query.sortBy
      : "created_at";
    const sortOrder = req.query.sortOrder === "ASC" ? "ASC" : "DESC";

    const conditions = [];
    const params = [];

    if (search) {
      conditions.push(
        "(id LIKE ? OR guest_name LIKE ? OR email LIKE ? OR room_unit LIKE ? OR room_type LIKE ?)"
      );
      const like = `%${search}%`;
      params.push(like, like, like, like, like);
    }
    if (channel && channel !== "ALL") {
      conditions.push("channel = ?");
      params.push(channel);
    }
    if (status && status !== "ALL") {
      conditions.push("status = ?");
      params.push(status);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM reservations ${whereClause}`,
      params
    );

    const [rows] = await pool.query(
      `SELECT * FROM reservations ${whereClause} ORDER BY ${sortBy} ${sortOrder} LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({
      success: true,
      data: rows.map(formatReservationRow),
      pagination: buildPaginationMeta(page, limit, total),
    });
  } catch (err) {
    next(err);
  }
});

app.post("/api/admin/reservations", async (req, res, next) => {
  try {
    const {
      guestName,
      email = "guest@example.com",
      phone = "+62 812 0000 0000",
      roomUnit = "101",
      channel = "Direct",
      checkIn,
      checkOut,
      guests = 2,
      status = "Confirmed",
    } = req.body;

    if (!guestName || !checkIn || !checkOut) {
      return res.status(400).json({
        success: false,
        message: "Guest name, check-in, and check-out are required.",
      });
    }

    const [unitRows] = await pool.query(
      "SELECT * FROM room_units WHERE room_number = ?",
      [roomUnit]
    );
    const unit = unitRows[0] || { type_name: "Superior Room", rate: 850000 };
    const nights = calculateNights(checkIn, checkOut);
    const total = Number(unit.rate) * nights;
    const id = generateBookingCode();

    await pool.query(
      `INSERT INTO reservations (
        id, guest_name, email, phone, room_unit, room_type, channel,
        check_in, check_out, guests, total, status, synced_via_hostex
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
      [
        id,
        String(guestName).trim(),
        String(email).trim(),
        String(phone).trim(),
        roomUnit,
        unit.type_name,
        channel,
        checkIn,
        checkOut,
        Number(guests) || 2,
        total,
        status,
      ]
    );

    await addHostexLog(
      channel,
      `PMS reservation #${id} created for ${guestName} (Room ${roomUnit})`,
      "success"
    );

    const [created] = await pool.query("SELECT * FROM reservations WHERE id = ?", [id]);
    return res.status(201).json({
      success: true,
      data: formatReservationRow(created[0]),
    });
  } catch (err) {
    return next(err);
  }
});

app.put("/api/admin/reservations/:id", async (req, res, next) => {
  try {
    const [existing] = await pool.query("SELECT * FROM reservations WHERE id = ?", [
      req.params.id,
    ]);
    if (!existing.length) {
      return res.status(404).json({ success: false, message: "Reservation not found." });
    }
    const cur = existing[0];
    const {
      guestName,
      email,
      phone,
      roomUnit,
      channel,
      checkIn,
      checkOut,
      guests,
      status,
    } = req.body;

    const nextUnit = roomUnit || cur.room_unit;
    const [unitRows] = await pool.query(
      "SELECT * FROM room_units WHERE room_number = ?",
      [nextUnit]
    );
    const unit = unitRows[0] || { type_name: cur.room_type, rate: 850000 };
    const nextIn = checkIn || cur.check_in;
    const nextOut = checkOut || cur.check_out;
    const nights = calculateNights(nextIn, nextOut);
    const nextTotal = Number(unit.rate) * nights;

    await pool.query(
      `UPDATE reservations
       SET guest_name = ?, email = ?, phone = ?, room_unit = ?, room_type = ?,
           channel = ?, check_in = ?, check_out = ?, guests = ?, total = ?, status = ?
       WHERE id = ?`,
      [
        guestName || cur.guest_name,
        email || cur.email,
        phone || cur.phone,
        nextUnit,
        unit.type_name,
        channel || cur.channel,
        nextIn,
        nextOut,
        guests !== undefined ? Number(guests) : cur.guests,
        nextTotal,
        status || cur.status,
        req.params.id,
      ]
    );

    await addHostexLog(
      channel || cur.channel,
      `Updated reservation #${req.params.id} (${status || cur.status})`,
      "info"
    );

    const [updated] = await pool.query("SELECT * FROM reservations WHERE id = ?", [
      req.params.id,
    ]);
    return res.json({ success: true, data: formatReservationRow(updated[0]) });
  } catch (err) {
    return next(err);
  }
});

app.delete("/api/admin/reservations/:id", async (req, res, next) => {
  try {
    const [existing] = await pool.query("SELECT * FROM reservations WHERE id = ?", [
      req.params.id,
    ]);
    if (!existing.length) {
      return res.status(404).json({ success: false, message: "Reservation not found." });
    }
    const target = existing[0];
    await pool.query("DELETE FROM reservations WHERE id = ?", [req.params.id]);
    await addHostexLog(
      target.channel,
      `Deleted reservation #${req.params.id} and released Room ${target.room_unit} to Hostex`,
      "info"
    );
    return res.json({ success: true, message: "Reservation deleted." });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/admin/rooms-inventory", async (req, res, next) => {
  try {
    const { page, limit, offset, search } = parsePagination(req.query);
    const status = req.query.status ? String(req.query.status).trim() : "";

    const conditions = [];
    const params = [];
    if (search) {
      conditions.push("(room_number LIKE ? OR type_name LIKE ?)");
      const like = `%${search}%`;
      params.push(like, like);
    }
    if (status && status !== "ALL") {
      conditions.push("status = ?");
      params.push(status);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM room_units ${whereClause}`,
      params
    );
    const [rows] = await pool.query(
      `SELECT id, room_number AS number, type_id AS typeId, type_name AS typeName, floor, rate, status
       FROM room_units ${whereClause} ORDER BY room_number ASC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({
      success: true,
      data: rows.map((u) => ({ ...u, rate: Number(u.rate) })),
      pagination: buildPaginationMeta(page, limit, total),
    });
  } catch (err) {
    next(err);
  }
});

app.put("/api/admin/rooms-inventory/:id", async (req, res, next) => {
  try {
    const { status, rate } = req.body;
    const validStatuses = ["Clean", "Occupied", "Dirty", "Maintenance"];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid room status." });
    }

    const [existing] = await pool.query("SELECT * FROM room_units WHERE id = ?", [
      req.params.id,
    ]);
    if (!existing.length) {
      return res.status(404).json({ success: false, message: "Room unit not found." });
    }

    const cur = existing[0];
    await pool.query("UPDATE room_units SET status = ?, rate = ? WHERE id = ?", [
      status || cur.status,
      rate !== undefined ? Number(rate) : Number(cur.rate),
      req.params.id,
    ]);

    return res.json({ success: true, message: "Room inventory updated." });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/admin/inquiries", async (req, res, next) => {
  try {
    const { page, limit, offset, search } = parsePagination(req.query);
    const conditions = [];
    const params = [];

    if (search) {
      conditions.push("(full_name LIKE ? OR email LIKE ? OR subject LIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM contact_inquiries ${whereClause}`,
      params
    );
    const [rows] = await pool.query(
      `SELECT * FROM contact_inquiries ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({
      success: true,
      data: rows,
      pagination: buildPaginationMeta(page, limit, total),
    });
  } catch (err) {
    next(err);
  }
});

app.post("/api/admin/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "No image file uploaded." });
  }
  return res.status(201).json({
    success: true,
    data: {
      filename: req.file.filename,
      url: `/uploads/${req.file.filename}`,
    },
  });
});

// ============================================================================
// HOSTEX CHANNEL MANAGER INTEGRATION ENDPOINTS
// ============================================================================

app.get("/api/integrations/hostex/status", async (_, res, next) => {
  try {
    const [settingRows] = await pool.query(
      "SELECT is_connected, property_id, api_token FROM hostex_settings WHERE id = 1"
    );
    const settings = settingRows[0] || {
      is_connected: 0,
      property_id: "",
      api_token: "",
    };
    const [chRows] = await pool.query("SELECT * FROM hostex_channels ORDER BY id ASC");
    const [logRows] = await pool.query(
      "SELECT * FROM hostex_logs ORDER BY id DESC LIMIT 30"
    );

    res.json({
      success: true,
      data: {
        isConnected: Boolean(settings.is_connected),
        propertyId: settings.property_id || "",
        apiToken: settings.api_token || "",
        channels: chRows.map((c) => ({
          id: c.id,
          name: c.name,
          hostexListingId: c.hostex_listing_id,
          mappedRooms: Number(c.mapped_rooms),
          commission: c.commission,
          status: c.status,
          twoWaySync: Boolean(c.two_way_sync),
          lastSync: c.last_sync,
          bookingsThisMonth: Number(c.bookings_this_month),
        })),
        logs: logRows.map((l) => ({
          id: `log-${l.id}`,
          time: l.time_label,
          channel: l.channel,
          event: l.event,
          type: l.log_type,
        })),
      },
    });
  } catch (err) {
    next(err);
  }
});

app.post("/api/integrations/hostex/connect", async (req, res, next) => {
  try {
    const { propertyId, apiToken } = req.body;
    if (!propertyId || !apiToken) {
      return res.status(400).json({
        success: false,
        message: "Hostex Property ID and API Token are required.",
      });
    }

    await pool.query(
      `INSERT INTO hostex_settings (id, is_connected, property_id, api_token)
       VALUES (1, 1, ?, ?)
       ON DUPLICATE KEY UPDATE is_connected = 1, property_id = VALUES(property_id), api_token = VALUES(api_token)`,
      [String(propertyId).trim(), String(apiToken).trim()]
    );

    await pool.query(
      "UPDATE hostex_channels SET status = 'Connected', two_way_sync = 1, last_sync = 'Just now'"
    );
    await addHostexLog(
      "Hostex API",
      `Connected Property ${String(propertyId).trim()} — 5 OTA channels activated`,
      "success"
    );

    return res.json({ success: true, message: "Hostex connected successfully." });
  } catch (err) {
    return next(err);
  }
});

app.post("/api/integrations/hostex/disconnect", async (_, res, next) => {
  try {
    await pool.query("UPDATE hostex_settings SET is_connected = 0 WHERE id = 1");
    await pool.query(
      "UPDATE hostex_channels SET status = 'Disconnected', two_way_sync = 0, last_sync = 'Not synced' WHERE id != 'ch-direct'"
    );
    await addHostexLog("Hostex API", "Hostex Channel Manager disconnected", "info");
    return res.json({ success: true, message: "Hostex disconnected." });
  } catch (err) {
    return next(err);
  }
});

app.post("/api/integrations/hostex/sync", async (_, res, next) => {
  try {
    await pool.query("UPDATE hostex_channels SET last_sync = 'Just now'");
    await addHostexLog(
      "All Channels",
      "Full 2-way inventory & rate parity sync via Hostex API",
      "success"
    );
    res.json({ success: true, message: "All Hostex channels synchronized." });
  } catch (err) {
    next(err);
  }
});

app.post("/api/integrations/hostex/channels/:id/sync", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM hostex_channels WHERE id = ?", [
      req.params.id,
    ]);
    if (!rows.length) {
      return res.status(404).json({ success: false, message: "Channel not found." });
    }
    await pool.query("UPDATE hostex_channels SET last_sync = 'Just now' WHERE id = ?", [
      req.params.id,
    ]);
    await addHostexLog(
      rows[0].name,
      "Manual availability & rate parity sync completed",
      "success"
    );
    return res.json({ success: true, message: `${rows[0].name} synchronized.` });
  } catch (err) {
    return next(err);
  }
});

app.put("/api/integrations/hostex/channels/:id", async (req, res, next) => {
  try {
    const { twoWaySync } = req.body;
    await pool.query("UPDATE hostex_channels SET two_way_sync = ? WHERE id = ?", [
      twoWaySync ? 1 : 0,
      req.params.id,
    ]);
    return res.json({ success: true, message: "Channel sync setting updated." });
  } catch (err) {
    return next(err);
  }
});

app.get("/api/integrations/hostex/logs", async (req, res, next) => {
  try {
    const { page, limit, offset, search } = parsePagination(req.query);
    const conditions = [];
    const params = [];
    if (search) {
      conditions.push("(channel LIKE ? OR event LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }
    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM hostex_logs ${whereClause}`,
      params
    );
    const [rows] = await pool.query(
      `SELECT * FROM hostex_logs ${whereClause} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );
    res.json({
      success: true,
      data: rows.map((l) => ({
        id: `log-${l.id}`,
        time: l.time_label,
        channel: l.channel,
        event: l.event,
        type: l.log_type,
      })),
      pagination: buildPaginationMeta(page, limit, total),
    });
  } catch (err) {
    next(err);
  }
});

app.post("/api/integrations/hostex/webhook", async (req, res, next) => {
  try {
    const {
      guestName = "OTA Guest",
      email = "ota-guest@example.com",
      phone = "+62 812 0000 1234",
      channel = "Booking.com",
      roomUnit = "102",
      checkIn,
      checkOut,
    } = req.body;

    const today = new Date();
    const defaultIn = today.toISOString().split("T")[0];
    const outDate = new Date(today);
    outDate.setDate(today.getDate() + 2);
    const defaultOut = outDate.toISOString().split("T")[0];

    const finalIn = checkIn || defaultIn;
    const finalOut = checkOut || defaultOut;

    const [unitRows] = await pool.query(
      "SELECT * FROM room_units WHERE room_number = ?",
      [roomUnit]
    );
    const unit = unitRows[0] || { type_name: "Superior Room", rate: 850000 };
    const total = Number(unit.rate) * calculateNights(finalIn, finalOut);
    const id = generateBookingCode();

    await pool.query(
      `INSERT INTO reservations (
        id, guest_name, email, phone, room_unit, room_type, channel,
        check_in, check_out, guests, total, status, synced_via_hostex
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 2, ?, 'Confirmed', 1)`,
      [id, guestName, email, phone, roomUnit, unit.type_name, channel, finalIn, finalOut, total]
    );

    await addHostexLog(
      channel,
      `Webhook received: Imported OTA reservation #${id} for ${guestName}`,
      "success"
    );

    res.status(201).json({ success: true, data: { id } });
  } catch (err) {
    next(err);
  }
});

// ============================================================================
// GLOBAL ERROR HANDLER
// ============================================================================

app.use((err, _, res, __) => {
  console.error("[API Error]", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`The Valmont Hotel API running on http://localhost:${PORT}`);
});
