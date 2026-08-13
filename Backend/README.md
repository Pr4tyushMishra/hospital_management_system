# CarePulse Hospital Management System (HMS) — Backend API

An enterprise-grade, RESTful backend for the **CarePulse Hospital Management System (HMS)** built with **Node.js**, **Express.js**, and **MongoDB / Mongoose**.

---

## 1. Architectural Highlights

- **Layered OOP Architecture**: `routes → controllers → services → models`.
  - Abstract `BaseService` & `BaseController` classes provide standardized CRUD, query parsing, pagination, and sorting across all domain resources.
- **Server-Side RBAC**: Explicit JWT verification with role validation (`super_admin`, `admin`, `patient`) and fine-grained permission matrix checks (`manage_patients`, `manage_billing`, `manage_appointments`, etc.).
- **Fault Containment & Resilience**: Centralized error middleware, decoupled domain handlers, and concurrency-safe validation.
- **Concurrency-Safe Appointment Booking**: Double-booking guard backed by a MongoDB compound index on `{ doctorId, appointmentDate, slot }`.
- **Security**: Password hashing via `bcryptjs` (salt cost 10), HTTP security headers via `helmet`, explicit CORS allow-listing, rate limiting on sensitive endpoints, and automated audit logging.

---

## 2. Project Structure

```
HMS/Backend/
├── src/
│   ├── config/
│   │   ├── db.js                 # Resilient Mongoose connection
│   │   ├── env.js                # Centralized environment validator
│   │   └── constants.js          # Roles, statuses, permissions, error codes
│   ├── models/
│   │   ├── User.js               # Auth, role, permission array, status, bcrypt hooks
│   │   ├── Patient.js            # Demographics, blood group, emergency contact
│   │   ├── Doctor.js             # Specialty, experience, fee, weekly shift slots
│   │   ├── Department.js         # Clinical department taxonomy
│   │   ├── Service.js            # Tariff pricing catalog & lab investigations
│   │   ├── Appointment.js        # Status lifecycle state machine & compound index
│   │   ├── Invoice.js            # Billing ledger, itemization, tax & settlement
│   │   ├── Notification.js       # Alerts, type, read status
│   │   ├── Enquiry.js            # Patient contact submissions & CRM triage
│   │   ├── Notice.js             # Hospital bulletins & announcements
│   │   ├── Faq.js                # Knowledge base items
│   │   ├── AuditLog.js           # Administrative action audit trail
│   │   └── Setting.js            # Key-value system configurations
│   ├── utils/
│   │   ├── apiError.js           # OOP Custom error hierarchy (ApiError, BadRequest, etc.)
│   │   ├── apiResponse.js        # Standardized { success, data, message, meta }
│   │   ├── asyncHandler.js       # Async wrapper forwarding to next(err)
│   │   ├── logger.js             # Structured console & request logger
│   │   └── pagination.js         # Query pagination, sorting, and filter parsing
│   ├── services/                 # OOP Domain Services extending BaseService
│   ├── controllers/              # OOP Domain Controllers extending BaseController
│   ├── middlewares/              # Auth, RBAC, Validation, Audit, RateLimit, Error
│   ├── validators/               # Joi schemas per resource
│   ├── routes/                   # REST routes mounted under /api
│   ├── app.js                    # Express app configuration
│   └── server.js                 # HTTP listener & lifecycle handlers
├── seed/
│   └── seed.js                   # Idempotent DB seeder
├── test/
│   └── api.test.js               # Integration test suite
├── .env.example
├── .env
├── package.json
└── README.md
```

---

## 3. Quick Start & Execution

### 3.1 Install Dependencies
```bash
cd Backend
npm install
```

### 3.2 Configure Environment
```bash
cp .env.example .env
```

### 3.3 Seed Demo Database (Optional / Recommended)
```bash
npm run seed
```

### 3.4 Run Development Server
```bash
npm run dev
```
The server will start at `http://localhost:5000`.

### 3.5 Run Integration Tests
```bash
npm test
```

---

## 4. API Endpoints Overview

All endpoints are prefixed with `/api`.

### 4.1 Authentication & Profile (`/api/auth`)
- `POST /api/auth/register` — Public patient self-registration
- `POST /api/auth/login` — Account login & token generation
- `POST /api/auth/refresh` — Issue new access token using refresh token
- `POST /api/auth/logout` — Invalidate session
- `GET /api/auth/me` — Retrieve authenticated user profile
- `POST /api/auth/change-password` — Change account password

### 4.2 User Management (`/api/users`) — *Super Admin Only*
- `GET /api/users` — List system users with pagination & search
- `POST /api/users/staff` — Provision new staff user
- `GET /api/users/:id` — User details
- `PATCH /api/users/:id/permissions` — Update user's granular RBAC permissions
- `PATCH /api/users/:id/status` — Toggle user active / suspended status
- `DELETE /api/users/:id` — Delete user account

### 4.3 Patient Registry (`/api/patients`)
- `GET /api/patients/profile/me` — Patient's own demographics (Patient role)
- `GET /api/patients` — List patients (Admin / Super Admin)
- `POST /api/patients` — Register new patient (Admin / Super Admin)
- `GET /api/patients/:id` — View patient medical profile
- `PATCH /api/patients/:id` — Update patient record

### 4.4 Doctors & Shift Schedules (`/api/doctors`)
- `GET /api/doctors` — Public directory with search & department filters
- `GET /api/doctors/:id` — Physician profile
- `GET /api/doctors/:id/slots?date=YYYY-MM-DD` — Real-time day slot availability
- `POST /api/doctors` — Onboard new physician (Admin / Super Admin)
- `PATCH /api/doctors/:id` — Update physician shifts or details
- `DELETE /api/doctors/:id` — Decommission physician

### 4.5 Clinical Departments (`/api/departments`)
- `GET /api/departments` — List departments (Public)
- `GET /api/departments/:id` — Department detail
- `POST /api/departments` — Create department (Admin / Super Admin)
- `PATCH /api/departments/:id` — Update department
- `DELETE /api/departments/:id` — Delete department

### 4.6 Tariff Services & Diagnostics (`/api/services`)
- `GET /api/services` — Public tariffs catalog
- `POST /api/services` — Create service (Admin / Super Admin)
- `PATCH /api/services/:id` — Update tariff price
- `DELETE /api/services/:id` — Delete service

### 4.7 Appointments & Triage (`/api/appointments`)
- `POST /api/appointments` — Book appointment (Double-booking protected)
- `GET /api/appointments/my-appointments` — Patient's appointments
- `GET /api/appointments` — Master appointment queue (Admin / Super Admin)
- `PATCH /api/appointments/:id/status` — State machine transition (`confirmed`, `completed`)
- `POST /api/appointments/:id/cancel` — Cancel appointment with reason

### 4.8 Billing & Invoices (`/api/invoices`)
- `GET /api/invoices/my-invoices` — Patient's bills & receipts
- `GET /api/invoices` — Hospital billing ledger (Admin / Super Admin)
- `POST /api/invoices` — Generate invoice for consultation/procedures
- `PATCH /api/invoices/:id/pay` — Settle balance / mark as paid

### 4.9 Enquiries & Contact (`/api/enquiries`)
- `POST /api/enquiries` — Public contact form submission (Rate limited)
- `GET /api/enquiries` — Staff CRM enquiry queue
- `PATCH /api/enquiries/:id/respond` — Record response & update status

### 4.10 Intelligence & System (`/api/reports`, `/api/audit-logs`, `/api/settings`)
- `GET /api/reports/overview` — Executive KPIs, revenue trajectory, department volume
- `GET /api/audit-logs` — Security & administrative action audit trail
- `GET /api/settings` — Hospital parameters & contact info
- `PUT /api/settings` — Update hospital configuration (Super Admin)
- `GET /api/health` — Health and uptime check

---

## 5. Demo Evaluation Credentials

| Role | Email | Password |
|---|---|---|
| **Super Admin** | `superadmin@demo.com` | `Admin@123456` |
| **Admin / Staff** | `admin@demo.com` | `Admin@123456` |
| **Patient** | `patient@demo.com` | `Patient@123456` |
