"use strict";

require("dotenv").config();

const crypto = require("node:crypto");
const path = require("node:path");
const bcrypt = require("bcryptjs");
const { MongoStore } = require("connect-mongo");
const { rateLimit } = require("express-rate-limit");
const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const mongoose = require("mongoose");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = (process.env.MONGODB_URI || "").trim();
const SESSION_SECRET = process.env.SESSION_SECRET || "";
const SESSION_MAX_AGE = 7 * 24 * 60 * 60 * 1000;
const PROFILE_FIELDS = [
  "name", "username", "college", "department", "degree", "year", "semester",
  "cgpa", "location", "bio", "linkedin", "github", "portfolio", "public"
];
const ARRAY_FIELDS = ["skills", "projects", "achievements", "experiences", "education"];

const projectSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, default: "" },
  description: { type: String, default: "" },
  tech: { type: String, default: "" },
  technologies: { type: [String], default: [] },
  github: { type: String, default: "" },
  live: { type: String, default: "" }
}, { _id: false, strict: true });

const achievementSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, default: "" },
  issuer: { type: String, default: "" },
  description: { type: String, default: "" },
  date: { type: String, default: "" },
  certificate: { type: String, default: "" },
  verified: { type: Boolean, default: false }
}, { _id: false, strict: true });

const experienceSchema = new mongoose.Schema({
  id: { type: String, required: true },
  company: { type: String, default: "" },
  position: { type: String, default: "" },
  description: { type: String, default: "" },
  start: { type: String, default: "" },
  end: { type: String, default: "" }
}, { _id: false, strict: true });

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: "Other" }
}, { _id: false, strict: true });

const educationSchema = new mongoose.Schema({
  id: { type: String, required: true },
  institution: { type: String, default: "" },
  degree: { type: String, default: "" },
  field: { type: String, default: "" },
  start: { type: String, default: "" },
  end: { type: String, default: "" },
  grade: { type: String, default: "" }
}, { _id: false, strict: true });

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, lowercase: true, trim: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, select: false },
  passwordHash: { type: String, required: true, select: false },
  role: {
    type: String,
    enum: ["student", "faculty", "recruiter", "institution_admin"],
    default: "student",
    index: true
  },
  college: { type: String, required: true, trim: true, maxlength: 160, index: true },
  department: { type: String, default: "", maxlength: 120 },
  degree: { type: String, default: "", maxlength: 120 },
  year: { type: String, default: "", maxlength: 12 },
  semester: { type: String, default: "", maxlength: 40 },
  cgpa: { type: String, default: "", maxlength: 16 },
  location: { type: String, default: "", maxlength: 160 },
  bio: { type: String, default: "", maxlength: 2000 },
  linkedin: { type: String, default: "" },
  github: { type: String, default: "" },
  portfolio: { type: String, default: "" },
  public: { type: Boolean, default: true, index: true },
  verified: { type: Boolean, default: false },
  skills: { type: [skillSchema], default: [] },
  projects: { type: [projectSchema], default: [] },
  achievements: { type: [achievementSchema], default: [] },
  experiences: { type: [experienceSchema], default: [] },
  education: { type: [educationSchema], default: [] }
}, { timestamps: true, strict: true });

const User = mongoose.models.User || mongoose.model("User", userSchema);
let sessionMiddleware = null;
let persistenceError = "MongoDB Atlas is not configured for this service.";

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "1mb" }));

app.use((req, res, next) => {
  if (req.path.startsWith("/api/") && req.path !== "/api/health" && sessionMiddleware) {
    return sessionMiddleware(req, res, next);
  }
  next();
});

function apiError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function safeUrl(value) {
  const input = cleanText(value, 500);
  if (!input) return "";
  try {
    const url = new URL(input);
    return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}

function normalizeEmail(value) {
  const email = cleanText(value, 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw apiError(400, "Enter a valid email address.");
  }
  return email;
}

function toAccount(user) {
  const data = user.toObject ? user.toObject() : user;
  return {
    id: String(data._id),
    username: data.username,
    name: data.name,
    email: data.email,
    role: data.role,
    college: data.college,
    department: data.department || "",
    degree: data.degree || "",
    year: data.year || "",
    semester: data.semester || "",
    cgpa: data.cgpa || "",
    location: data.location || "",
    bio: data.bio || "",
    linkedin: data.linkedin || "",
    github: data.github || "",
    portfolio: data.portfolio || "",
    public: Boolean(data.public),
    verified: Boolean(data.verified),
    skills: data.skills || [],
    projects: data.projects || [],
    achievements: data.achievements || [],
    experiences: data.experiences || [],
    education: data.education || []
  };
}

function toPublicProfile(user) {
  const account = toAccount(user);
  delete account.email;
  return account;
}

function makeSlug(name) {
  return cleanText(name, 100).toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32) || "student";
}

async function uniqueUsername(name) {
  const base = makeSlug(name);
  let candidate = base;
  let suffix = 1;
  while (await User.exists({ username: candidate })) {
    suffix += 1;
    candidate = base.slice(0, Math.max(1, 32 - String(suffix).length - 1)) + "-" + suffix;
    if (suffix > 1000) throw apiError(409, "Could not create a unique username. Try a different name.");
  }
  return candidate;
}

function safeInviteCode(actual, expected) {
  if (!expected || typeof actual !== "string") return false;
  const candidate = Buffer.from(actual);
  const configured = Buffer.from(expected);
  return candidate.length === configured.length && crypto.timingSafeEqual(candidate, configured);
}

function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: MONGODB_URI ? "MongoDB Atlas is not reachable. Check the Render environment variables and Atlas network access." : persistenceError
    });
  }
  next();
}

function requireSessionConfig(req, res, next) {
  if (!sessionMiddleware) {
    return res.status(503).json({ error: "Server sessions are not configured. Set SESSION_SECRET in Render and restart the service." });
  }
  next();
}

async function requireAuth(req, res, next) {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ error: "Please sign in to continue." });
  }
  try {
    const user = await User.findById(req.session.userId).select("+email");
    if (!user) {
      req.session.destroy(() => {});
      return res.status(401).json({ error: "Your account is no longer available. Please sign in again." });
    }
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) return res.status(403).json({ error: "You do not have permission to access this section." });
    next();
  };
}

function sameOriginWrites(req, res, next) {
  if (!["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) return next();
  const origin = req.get("origin");
  if (!origin) return next();
  try {
    if (new URL(origin).host !== req.get("host")) {
      return res.status(403).json({ error: "Cross-origin requests are not allowed." });
    }
  } catch {
    return res.status(403).json({ error: "Invalid request origin." });
  }
  next();
}

function safeList(key, values, existing) {
  if (!Array.isArray(values)) throw apiError(400, "Profile list data must be an array.");
  const previous = new Map((existing || []).map(item => [item.id, item]));
  return values.slice(0, 100).map(value => {
    const item = value && typeof value === "object" ? value : {};
    const id = cleanText(item.id, 80) || crypto.randomUUID();
    const old = previous.get(id);
    if (key === "skills") {
      const skill = typeof value === "string" ? { name: value } : item;
      return {
        name: cleanText(skill.name, 100),
        category: cleanText(skill.category || "Other", 60) || "Other"
      };
    }
    if (key === "projects") {
      const technologies = Array.isArray(item.technologies)
        ? item.technologies.map(value => cleanText(value, 60)).filter(Boolean).slice(0, 30)
        : [];
      return {
        id,
        title: cleanText(item.title, 160),
        description: cleanText(item.description, 2000),
        tech: cleanText(item.tech, 500),
        technologies,
        github: safeUrl(item.github),
        live: safeUrl(item.live)
      };
    }
    if (key === "achievements") {
      return {
        id,
        title: cleanText(item.title, 160),
        issuer: cleanText(item.issuer, 160),
        description: cleanText(item.description, 2000),
        date: cleanText(item.date, 40),
        certificate: safeUrl(item.certificate),
        verified: Boolean(old && old.verified)
      };
    }
    if (key === "experiences") {
      return {
        id,
        company: cleanText(item.company, 160),
        position: cleanText(item.position, 160),
        description: cleanText(item.description, 2000),
        start: cleanText(item.start, 40),
        end: cleanText(item.end, 40)
      };
    }
    return {
      id,
      institution: cleanText(item.institution, 160),
      degree: cleanText(item.degree, 120),
      field: cleanText(item.field, 120),
      start: cleanText(item.start, 40),
      end: cleanText(item.end, 40),
      grade: cleanText(item.grade, 40)
    };
  });
}

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 12,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (req, res) => res.status(429).json({ error: "Too many sign-in attempts. Please wait a few minutes and try again." })
});

app.get("/api/health", (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  const sessionsReady = Boolean(sessionMiddleware);
  const ready = connected && sessionsReady;
  res.status(ready ? 200 : 503).json({
    ok: ready,
    database: connected ? "connected" : (MONGODB_URI ? "unavailable" : "not_configured"),
    sessions: sessionsReady ? "ready" : "not_configured"
  });
});

app.use("/api", sameOriginWrites);
app.use("/api", requireDatabase);

app.post("/api/auth/register", requireSessionConfig, authLimiter, async (req, res, next) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = typeof req.body.password === "string" ? req.body.password : "";
    if (Buffer.byteLength(password, "utf8") < 8 || Buffer.byteLength(password, "utf8") > 72) {
      throw apiError(400, "Password must be at least 8 characters and no more than 72 bytes.");
    }
    const name = cleanText(req.body.name, 100);
    const college = cleanText(req.body.college, 160);
    if (!name || !college) throw apiError(400, "Full name and college or organization are required.");

    const allowedRoles = ["student", "faculty", "recruiter", "institution_admin"];
    const role = allowedRoles.includes(req.body.role) ? req.body.role : "student";
    if (role === "institution_admin" && !safeInviteCode(req.body.inviteCode, process.env.INSTITUTION_ADMIN_INVITE_CODE)) {
      throw apiError(403, "Institution administrator accounts require an administrator invitation code.");
    }
    if (await User.exists({ email })) throw apiError(409, "An account with this email already exists.");

    const user = await User.create({
      username: await uniqueUsername(name),
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role,
      college,
      department: "",
      degree: "",
      public: true
    });

    await new Promise((resolve, reject) => req.session.regenerate(error => error ? reject(error) : resolve()));
    req.session.userId = String(user._id);
    await new Promise((resolve, reject) => req.session.save(error => error ? reject(error) : resolve()));
    res.status(201).json(toAccount(user));
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/login", requireSessionConfig, authLimiter, async (req, res, next) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = typeof req.body.password === "string" ? req.body.password : "";
    const user = await User.findOne({ email }).select("+email +passwordHash");
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw apiError(401, "Email or password is incorrect.");
    }
    await new Promise((resolve, reject) => req.session.regenerate(error => error ? reject(error) : resolve()));
    req.session.userId = String(user._id);
    await new Promise((resolve, reject) => req.session.save(error => error ? reject(error) : resolve()));
    res.json(toAccount(user));
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/logout", requireSessionConfig, (req, res) => {
  if (!req.session) return res.json({ ok: true });
  req.session.destroy(error => {
    if (error) return res.status(500).json({ error: "Could not end the session. Please try again." });
    res.clearCookie("studentsphere.sid", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production"
    });
    res.json({ ok: true });
  });
});

app.get("/api/auth/me", requireSessionConfig, requireAuth, (req, res) => {
  res.json(toAccount(req.user));
});

app.get("/api/users", requireSessionConfig, requireAuth, async (req, res, next) => {
  try {
    const users = await User.find({ role: "student", public: true }).sort({ name: 1 });
    res.json(users.map(toPublicProfile));
  } catch (error) {
    next(error);
  }
});

app.get("/api/public/users/:username", async (req, res, next) => {
  try {
    const user = await User.findOne({
      username: cleanText(req.params.username, 32).toLowerCase(),
      role: "student",
      public: true
    });
    if (!user) return res.status(404).json({ error: "This profile is unavailable or private." });
    res.json(toPublicProfile(user));
  } catch (error) {
    next(error);
  }
});

app.put("/api/me", requireSessionConfig, requireAuth, async (req, res, next) => {
  try {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const patch = {};
    for (const field of PROFILE_FIELDS) {
      if (!Object.prototype.hasOwnProperty.call(body, field)) continue;
      if (field === "public") {
        patch.public = body.public === true || body.public === "true";
      } else if (field === "linkedin" || field === "github" || field === "portfolio") {
        patch[field] = safeUrl(body[field]);
      } else {
        const limit = field === "bio" ? 2000 : (field === "name" ? 100 : 160);
        patch[field] = cleanText(body[field], limit);
      }
    }
    if (patch.name !== undefined && !patch.name) throw apiError(400, "Full name cannot be blank.");
    if (patch.college !== undefined && !patch.college) throw apiError(400, "College or organization cannot be blank.");
    if (patch.username !== undefined) {
      patch.username = patch.username.toLowerCase();
      if (!/^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/.test(patch.username)) {
        throw apiError(400, "Username must be 3–32 characters using letters, numbers, and hyphens.");
      }
      const duplicate = await User.exists({ username: patch.username, _id: { $ne: req.user._id } });
      if (duplicate) throw apiError(409, "That username is already taken.");
    }
    for (const field of ARRAY_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(body, field)) {
        patch[field] = safeList(field, body[field], req.user[field]);
      }
    }
    const updated = await User.findByIdAndUpdate(req.user._id, { $set: patch }, {
      new: true,
      runValidators: true
    }).select("+email");
    res.json(toAccount(updated));
  } catch (error) {
    next(error);
  }
});

app.get("/api/institution/summary", requireSessionConfig, requireAuth, requireRole("institution_admin"), async (req, res, next) => {
  try {
    const students = await User.find({ role: "student", college: req.user.college }).select("public verified projects");
    res.json({
      registeredStudents: students.length,
      publicProfiles: students.filter(student => student.public).length,
      verifiedProfiles: students.filter(student => student.verified).length,
      projectsShared: students.reduce((total, student) => total + student.projects.length, 0)
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/institution/students", requireSessionConfig, requireAuth, requireRole("institution_admin"), async (req, res, next) => {
  try {
    const students = await User.find({ role: "student", college: req.user.college })
      .select("+email name department verified")
      .sort({ name: 1 });
    res.json(students.map(student => ({
      id: String(student._id),
      name: student.name,
      email: student.email,
      department: student.department || "",
      verified: Boolean(student.verified)
    })));
  } catch (error) {
    next(error);
  }
});

app.use("/api", (req, res) => res.status(404).json({ error: "API endpoint not found." }));
app.use((req, res, next) => {
  if (["/server.js", "/package.json", "/package-lock.json", "/.env.example"].includes(req.path)) {
    return res.sendStatus(404);
  }
  next();
});
app.use(express.static(__dirname, { dotfiles: "deny" }));
app.use((req, res, next) => {
  if (req.method === "GET" && !req.path.startsWith("/api/")) {
    return res.sendFile(path.join(__dirname, "index.html"));
  }
  next();
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error && error.code === 11000) {
    return res.status(409).json({ error: "An account with that email or username already exists." });
  }
  if (error && error.name === "ValidationError") {
    return res.status(400).json({ error: "Some profile information is invalid. Please review the form." });
  }
  const status = Number(error && error.status) || 500;
  if (status >= 500) console.error("Request failed:", error && error.message);
  res.status(status).json({ error: status >= 500 ? "The server could not complete that request." : error.message });
});

async function start() {
  if (MONGODB_URI) {
    try {
      await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 12000 });
      if (!SESSION_SECRET || SESSION_SECRET.length < 32) {
        throw new Error("SESSION_SECRET must contain at least 32 characters.");
      }
      sessionMiddleware = session({
        name: "studentsphere.sid",
        secret: SESSION_SECRET,
        store: MongoStore.create({
          client: mongoose.connection.getClient(),
          collectionName: "sessions",
          ttl: Math.floor(SESSION_MAX_AGE / 1000)
        }),
        resave: false,
        saveUninitialized: false,
        rolling: true,
        cookie: {
          httpOnly: true,
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
          maxAge: SESSION_MAX_AGE
        }
      });
      persistenceError = "";
      console.log("Connected to MongoDB Atlas.");
    } catch (error) {
      persistenceError = "MongoDB is not ready. Check MONGODB_URI, SESSION_SECRET, and Atlas network access, then restart the service.";
      console.error("MongoDB setup is incomplete:", error.message);
    }
  }
  app.listen(PORT, "0.0.0.0", () => console.log("StudentSphere server listening on port " + PORT + "."));
}

start().catch(error => {
  console.error("StudentSphere could not start:", error.message);
  process.exitCode = 1;
});
