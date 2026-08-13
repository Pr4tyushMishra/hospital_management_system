# Hospital Management System — Backend Specification

**Stack:** Node.js + Express.js + MongoDB/Mongoose
**Architecture:** Layered — `routes → controllers → services → models`
**Source doc:** ADVMEN Technology Pvt. Ltd. — MERN Stack Developer Hiring Assignment (HMS)

---

## 1. Goals

Build a secure, RESTful backend that powers three role-based dashboards (Super Admin, Admin/Staff, User/Patient) and a public hospital website. RBAC must be enforced **server-side** — hiding a menu item on the frontend is not authorization. Every protected endpoint must independently verify the caller's JWT and role/permission before executing.

---

## 2. Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js                 # Mongoose connection
│   │   ├── env.js                # centralized env var loader/validator
│   │   └── constants.js          # roles, statuses, enums
│   ├── models/
│   │   ├── User.js
│   │   ├── Patient.js
│   │   ├── Doctor.js
│   │   ├── Department.js
│   │   ├── Service.js
│   │   ├── Appointment.js
│   │   ├── Invoice.js
│   │   ├── Notification.js
│   │   ├── Enquiry.js
│   │   ├── Notice.js
│   │   ├── Faq.js
│   │   ├── AuditLog.js
│   │   └── Setting.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── patient.routes.js
│   │   ├── doctor.routes.js
│   │   ├── department.routes.js
│   │   ├── service.routes.js
│   │   ├── appointment.routes.js
│   │   ├── invoice.routes.js
│   │   ├── notification.routes.js
│   │   ├── enquiry.routes.js
│   │   ├── content.routes.js     # notices, FAQs, banners
│   │   ├── report.routes.js
│   │   └── index.js              # mounts all routers under /api
│   ├── controllers/
│   │   └── (one per resource, thin — validate input already done, call service, shape response)
│   ├── services/
│   │   └── (business logic: slot availability, duplicate-booking checks, invoice totals, audit logging)
│   ├── middlewares/
│   │   ├── auth.middleware.js        # verifies JWT, attaches req.user
│   │   ├── rbac.middleware.js        # requireRole(...roles), requirePermission(...)
│   │   ├── validate.middleware.js    # runs Joi/Zod schema, 400 on failure
│   │   ├── error.middleware.js       # centralized error handler (last in chain)
│   │   ├── rateLimit.middleware.js   # stricter limits on /auth and public write endpoints
│   │   └── audit.middleware.js       # logs sensitive admin actions
│   ├── validators/
│   │   └── (Joi/Zod schemas per resource, request body/query/params)
│   ├── utils/
│   │   ├── apiResponse.js        # { success, data, message, meta } shape
│   │   ├── apiError.js           # custom error class with statusCode
│   │   ├── asyncHandler.js       # wraps controllers, forwards errors to next()
│   │   ├── logger.js             # request/error logging
│   │   └── pagination.js         # page/limit/sort/filter helper
│   ├── app.js                    # express app, middleware wiring, helmet, cors
│   └── server.js                 # entrypoint, starts HTTP server
├── seed/
│   └── seed.js                   # demo accounts + sample departments/doctors/services
├── .env.example
├── .gitignore
└── package.json
```

---

## 3. Environment Variables (`.env.example`)

```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/hms
JWT_ACCESS_SECRET=change_me
JWT_REFRESH_SECRET=change_me
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
CORS_ORIGIN=http://localhost:5173
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```
`.env` is git-ignored. Never commit real secrets; provide separate values per environment (local/staging/prod).

---

## 4. Roles & RBAC Model

| Role | Enum value | Notes |
|---|---|---|
| Super Admin | `super_admin` | Full access, manages admins/staff and permissions |
| Admin/Staff | `admin` | Operational access; some actions gated by a permission matrix |
| Patient | `patient` | Self-service portal only, scoped to own records |
| (Bonus) Doctor | `doctor` | Own schedule/appointments only |

**Enforcement pattern (every protected route):**
```
router.get('/api/patients', authMiddleware, requireRole('admin', 'super_admin'), controller.list)
```
- `authMiddleware` verifies the JWT signature/expiry and loads `req.user` (id, role, permissions, status).
- `requireRole` / `requirePermission` checks the role or fine-grained permission (for Admin/Staff whose access can be limited by the Super Admin's permission matrix — see `settings`/`users.permissions`).
- Resource-level checks (e.g., a patient can only fetch **their own** appointment) happen in the service layer by comparing `req.user.id` against the resource's owner field — never trust an `:id` in the URL alone.
- A disabled/deactivated account (`status: inactive`) must be rejected even with a valid token — check `user.status` on every request, not just at login.

---

## 5. Data Model (MongoDB Collections)

| Collection | Key Fields |
|---|---|
| `users` | name, email (unique), phone, passwordHash, role, permissions[], status, profile, createdAt |
| `patients` | userId (ref users), patientId (human-readable), DOB, gender, bloodGroup, address, emergencyContact |
| `doctors` | name, email, phone, departmentId, specialization, qualification, experience, consultationFee, availability[], status |
| `departments` | name, description, image, status |
| `services` | name, description, price, departmentId, status |
| `appointments` | patientId, doctorId, departmentId, appointmentDate, slot, reason, status (`pending/confirmed/completed/cancelled`), notes, createdBy |
| `invoices` | patientId, appointmentId, items[], subtotal, tax, discount, total, paymentStatus |
| `notifications` | userId, title, message, type, readAt, createdAt |
| `enquiries` | name, email, phone, subject, message, status, assignedTo |
| `notices` | title, content, image, status, publishedAt |
| `faqs` | question, answer, category, status |
| `auditLogs` | actorId, action, module, targetId, metadata, ip, createdAt |
| `settings` | key, value |

**Indexing notes:**
- `users.email` unique index.
- `appointments`: compound index on `{doctorId, appointmentDate, slot}` to enforce/query no-double-booking efficiently.
- `patients.userId` unique index (1:1 with users).
- Text index on `doctors.name`/`departments.name` if search is implemented.

**Referential fields** are `ObjectId` refs with Mongoose `populate` used sparingly (only in read endpoints that need it) to avoid over-fetching.

---

## 6. REST API Modules

All routes are prefixed `/api`. Response shape is consistent:
```json
{ "success": true, "data": {}, "message": "", "meta": { "page": 1, "limit": 20, "total": 0 } }
```
Errors:
```json
{ "success": false, "message": "Human readable error", "errors": [ { "field": "email", "message": "Invalid email" } ] }
```

### Auth
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public (patient self-registration) |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/refresh` | Public (valid refresh token) |
| POST | `/api/auth/logout` | Authenticated |

### Users
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/users` | super_admin |
| GET | `/api/users/:id` | super_admin, self |
| PATCH | `/api/users/:id` | super_admin, self (limited fields) |
| DELETE | `/api/users/:id` | super_admin |

### Patients
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/patients` | admin, super_admin |
| POST | `/api/patients` | admin, super_admin |
| GET | `/api/patients/:id` | admin, super_admin, self |
| PATCH | `/api/patients/:id` | admin, super_admin, self (limited) |

### Doctors / Departments / Services
Standard CRUD (`GET` list public for public site with `status: active` filter; write ops `admin`/`super_admin`).

### Appointments
| Method | Endpoint | Access | Notes |
|---|---|---|---|
| GET | `/api/appointments` | admin, super_admin, patient (own) | filter by status/date/doctor |
| POST | `/api/appointments` | patient, admin | service layer validates slot availability + duplicate booking |
| PATCH | `/api/appointments/:id/status` | admin, super_admin | patient can only `cancel` own pending/confirmed appointment |

### Invoices
CRUD scoped so patients only see their own; admin/super_admin manage all.

### Notifications
`GET /api/notifications` (own), `PATCH /api/notifications/:id/read`.

### Enquiries
`POST` public (contact form, rate-limited), `GET`/`PATCH` admin/super_admin.

### Content (notices, FAQs, banners)
`GET` public; `POST`/`PATCH` admin/super_admin.

### Reports
`GET /api/reports/overview` and role-authorized breakdowns (appointments/revenue/enquiries) — super_admin full, admin scoped to operational metrics.

Endpoint names may be adapted, but must stay RESTful, documented (README or Postman collection), and consistently protected.

---

## 7. Core Business Workflow (implementation checklist)

1. Registration/login issue an **access token** (short-lived) + **refresh token** (httpOnly cookie or secure storage) — see §8.
2. Booking flow (`POST /api/appointments`):
   - Validate patient, doctor, department, date, and slot exist and are active.
   - Check the doctor's `availability` covers the requested slot.
   - Reject if the same `{doctorId, appointmentDate, slot}` is already `pending`/`confirmed` (duplicate-booking guard, backed by the compound index in §5).
   - Persist with status `PENDING` (or `CONFIRMED` if auto-confirm is enabled).
3. Admin/staff update status via `PATCH /appointments/:id/status` — every transition is validated against a state machine (`pending → confirmed → completed`, or `→ cancelled` from pending/confirmed only).
4. Status changes push a `notifications` document for the patient (poll-based by default; Socket.IO is a bonus upgrade — see §12).
5. On `completed`, an `invoices` record can be generated (manual trigger or service hook).
6. Every Super Admin/Admin sensitive action (role change, status change, delete, permission edit) writes an `auditLogs` entry via `audit.middleware.js`.

---

## 8. Authentication & Security

- **Password hashing:** bcrypt/bcryptjs, cost factor ≥ 10. Never log or return `passwordHash`.
- **JWT:** short-lived access token (~15 min) + refresh token flow (`/api/auth/refresh`), so protected routes survive a page refresh without re-login. Access token carries `{ sub, role, permissions, iat, exp }` only — no sensitive data.
- **Middleware order:** `helmet()` → `cors({ origin: CORS_ORIGIN, credentials: true })` → body parser → rate limiter (auth routes) → routes → 404 handler → centralized `error.middleware.js` (last).
- **Validation:** every mutating route runs a Joi/Zod/express-validator schema in `validate.middleware.js` before the controller executes; reject unknown fields.
- **Error responses:** never leak stack traces, Mongo error internals, or secrets — map known errors (`ValidationError`, `CastError`, duplicate-key `11000`) to clean 4xx messages; unknown errors → generic 500 + server-side log only.
- **Rate limiting:** stricter window on `/api/auth/*` and `POST /api/enquiries` to blunt brute force/spam.
- **CORS:** explicit allow-list from `CORS_ORIGIN`, not `*`, especially once cookies/credentials are used.
- **Secrets:** all in `.env`, `.env` git-ignored, `.env.example` committed with placeholder values only.
- **Pagination/filtering/sorting:** every list endpoint accepts `page`, `limit`, `sort`, and resource-appropriate filters; defaults capped (e.g., `limit` max 100) to prevent unbounded queries.

---

## 9. Error Handling Pattern

```
asyncHandler(controllerFn)   // catches rejected promises, forwards to next(err)
  → error.middleware.js      // maps ApiError/ValidationError/CastError/11000 → { statusCode, message, errors }
```
All thrown domain errors extend a single `ApiError(statusCode, message, errors?)` class so the handler stays generic.

---

## 10. Seed Data (`seed/seed.js`)

Idempotent script that creates/upserts:
- Demo accounts: `superadmin@demo.com`, `admin@demo.com`, `patient@demo.com` (passwords supplied via env/CLI at seed time — never hard-coded in the repo).
- A handful of departments, services, and doctors so the public site and dashboards aren't empty on first run.
- Run via `npm run seed`.

---

## 11. Deployment

- Host: Render/Railway/AWS (or equivalent) for the API; MongoDB Atlas for the database.
- Separate `.env` per environment; production `CORS_ORIGIN` set to the deployed frontend domain.
- Expose a lightweight `GET /api/health` for uptime checks.
- Document base URL, demo credentials, and setup steps in the repo root `README.md`.

---

## 12. Bonus Additions (backend side, optional)

- Socket.IO namespace for real-time notification push on appointment status change.
- Nodemailer/SendGrid integration for email notifications on booking/status change.
- Stripe/Razorpay sandbox integration for invoice payment.
- PDF invoice generation (e.g., `pdfkit`) served via a signed download endpoint.
- Cloudinary/S3 integration for doctor photos, department images, notice banners.
- Automated tests (Jest + Supertest) for auth, RBAC guards, and the appointment-booking service.
- CI pipeline (GitHub Actions) running lint + tests on PRs.

---

## 13. Acceptance Checklist (backend-relevant subset)

- [ ] All three roles authenticate and receive correctly-scoped tokens.
- [ ] Every protected route rejects an unauthorized role even when called directly (not just hidden in UI).
- [ ] Refresh flow keeps a session alive across a browser refresh.
- [ ] Duplicate appointment booking is impossible at the API level.
- [ ] Validation errors return structured 400 responses; server errors never leak internals.
- [ ] Pagination/filtering/sorting work on all list endpoints.
- [ ] Audit log entries exist for sensitive admin actions.
- [ ] Seed script produces working demo accounts.
- [ ] README documents env vars, setup, and API (or a Postman collection is included).
