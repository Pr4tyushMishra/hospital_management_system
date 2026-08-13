# Hospital Management System — Frontend Specification

**Stack:** React.js + Vite + React Router + Tailwind CSS (or equivalent) + Axios
**State:** Context API / Redux Toolkit / Zustand for auth & global state
**Source doc:** ADVMEN Technology Pvt. Ltd. — MERN Stack Developer Hiring Assignment (HMS)

---

## 1. Goals

Deliver a fully responsive public hospital website plus three role-scoped, protected dashboards (Super Admin, Admin/Staff, User/Patient) that consume the backend REST API. Every API-driven screen must handle **loading, empty, success, and error** states — not just the happy path. Navigation is role-aware, but the frontend never assumes it's the last line of defense: the backend is.

---

## 2. Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   ├── client.js               # Axios instance, baseURL from env, interceptors (attach token, handle 401 refresh)
│   │   ├── auth.api.js
│   │   ├── patients.api.js
│   │   ├── doctors.api.js
│   │   ├── departments.api.js
│   │   ├── services.api.js
│   │   ├── appointments.api.js
│   │   ├── invoices.api.js
│   │   ├── notifications.api.js
│   │   ├── enquiries.api.js
│   │   ├── content.api.js
│   │   └── reports.api.js
│   ├── app/
│   │   ├── App.jsx
│   │   ├── router.jsx               # all routes, incl. protected/role-guarded
│   │   └── providers.jsx            # AuthProvider, ThemeProvider, QueryClient (if using react-query)
│   ├── auth/
│   │   ├── AuthContext.jsx          # or store/authSlice.js for Redux
│   │   ├── ProtectedRoute.jsx       # redirects to /login if unauthenticated
│   │   └── RoleRoute.jsx            # redirects/403s if role not permitted
│   ├── components/
│   │   ├── ui/                      # Button, Input, Select, Modal, Table, Pagination, Card, Badge, Alert, Loader, Skeleton
│   │   ├── layout/                  # PublicHeader, PublicFooter, DashboardSidebar, DashboardTopbar
│   │   └── shared/                  # EmptyState, ErrorState, ConfirmDialog, StatusBadge
│   ├── features/
│   │   ├── public/                  # Home, About, Departments, Doctors, Services, Appointment booking, Contact, FAQ, Privacy, Terms
│   │   ├── auth/                    # Login, Register
│   │   ├── super-admin/             # Dashboard, AdminManagement, UserManagement, PermissionMatrix, ContentManagement, Reports, AuditLogs, Settings
│   │   ├── admin/                   # Dashboard, Patients, Doctors, Departments, Appointments, Billing, Enquiries, Reports, Profile
│   │   └── patient/                 # Dashboard, Profile, BrowseDoctors, BookAppointment, MyAppointments, Billing, Notifications, Settings
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── usePagination.js
│   │   └── useDebounce.js           # for search/filter inputs
│   ├── utils/
│   │   ├── validators.js            # client-side mirror of backend validation (never a substitute for it)
│   │   ├── formatters.js            # currency, date, status label formatting
│   │   └── constants.js             # role enums, status enums, route paths
│   ├── styles/
│   │   └── index.css                # Tailwind entry + design tokens (see §5)
│   ├── main.jsx
│   └── App.css
├── .env.example                     # VITE_API_BASE_URL=...
├── .gitignore
└── package.json
```

---

## 3. Routing Map

| Path | Access | Notes |
|---|---|---|
| `/` `/about` `/departments` `/departments/:id` `/doctors` `/doctors/:id` `/services` `/services/:id` `/appointment` `/contact` `/faq` `/privacy` `/terms` | Public | Content loaded from backend where the spec calls for it |
| `/login` `/register` | Public (redirect away if already authenticated) | |
| `/super-admin/*` | `super_admin` only | `RoleRoute` |
| `/admin/*` | `admin`, `super_admin` | `RoleRoute` |
| `/patient/*` | `patient` | `RoleRoute` |

`ProtectedRoute` wraps all dashboard routes and checks the auth state (rehydrated from the refresh-token flow on app load, so a hard refresh doesn't bounce the user to `/login` unnecessarily). `RoleRoute` further checks `user.role` and renders a 403/Not-Authorized view rather than silently redirecting, so misrouted links are debuggable.

---

## 4. State & API Layer

- **Auth state:** current user, role, permissions, access token (in memory) + silent refresh via httpOnly cookie or refresh endpoint. On 401 from any API call, the Axios response interceptor attempts one silent refresh before forcing logout.
- **Server state:** either co-locate fetch/loading/error state per feature with simple hooks, or adopt React Query/TanStack Query for caching, retries, and stale-while-revalidate on list screens (recommended for dashboards with heavy tabular data).
- **Central Axios client** (`api/client.js`) sets `baseURL` from `VITE_API_BASE_URL`, attaches the bearer token, and normalizes error responses into a single shape the UI can render consistently.
- **Every list screen** supports the backend's pagination/filter/sort contract (`page`, `limit`, `sort`, filters) via `usePagination`.

---

## 5. Design System

Applying the practice of deliberate, non-template visual design rather than defaults:

- **Color:** a disciplined 60/30/10 palette — a neutral dominant (60%, backgrounds/surfaces), a secondary supporting tone (30%, cards/sidebars/borders), and a single accent (10%, primary actions, active states, critical status). A healthcare product reads best with a calm, clinical-but-warm base (e.g., soft off-white/slate neutrals) and one confident accent for CTAs — avoid defaulting to generic "medical blue on white" without intention.
- **Contrast:** WCAG AA minimum on all text/background pairs, including status badges and disabled states — verify small text (<18px) hits 4.5:1.
- **Depth:** purposeful skeuomorphic/neumorphic touches on key surfaces (dashboard KPI cards, the appointment status timeline, primary buttons) — soft layered shadows and subtle highlight/shadow pairing rather than flat everywhere, used selectively so it reads as considered rather than decorative.
- **Micro-interactions:** hover/focus/active states on buttons and table rows, animated status-badge transitions (e.g., pending → confirmed), skeleton loaders that morph into content rather than a jarring pop-in, toast confirmations on mutating actions.
- **Typography:** one type scale, consistent weight/size steps across public site and dashboards — headings should feel institutional/trustworthy, body copy should stay highly legible at small sizes for dense tables.
- **Status badges:** a fixed color-coded set for appointment (`pending/confirmed/completed/cancelled`) and payment (`unpaid/partial/paid`) states, reused everywhere the status appears so users pattern-match instantly.

---

## 6. Reusable Component Library (`components/ui/`)

| Component | Used for |
|---|---|
| Button | primary/secondary/destructive/ghost variants, loading state |
| Input / Select / Textarea | forms, with inline validation messaging |
| Modal | confirmations, quick-create forms |
| Table | sortable headers, row actions, responsive card fallback on mobile |
| Pagination | paired with `usePagination` |
| Card | KPI stats, doctor/department/service tiles |
| Badge | status indicators (§5) |
| Alert / Toast | success/error/info feedback on actions |
| Loader / Skeleton | loading state for every API-driven screen |
| EmptyState | zero-results state with a clear next action |
| ErrorState | failed-fetch state with retry |
| ConfirmDialog | required before any destructive action (deactivate, delete, cancel appointment) |

---

## 7. Public Website Screens

- **Home** — hero, hospital intro, emergency/contact CTA, departments preview, doctors preview, services preview, testimonials, latest notices (all backend-driven where the spec calls for it, not hard-coded).
- **About**, **Departments** (list + detail), **Doctors** (search/filter + profile detail), **Services** (list + detail), **Appointment booking**, **Contact/Enquiry** (form → `POST /api/enquiries`), **FAQ**, **Privacy**, **Terms**.
- **Login / Register.**
- Fully responsive: mobile-first breakpoints, tables collapse to cards on small screens, nav collapses to a drawer/hamburger.
- Every API-driven section renders loading → success/empty/error correctly, including on slow/failed network.

---

## 8. Super Admin Dashboard

- Overview KPIs: total users, patients, doctors, appointments, revenue, pending enquiries, recent activity feed.
- Admin/staff management: create, edit, activate/deactivate, assign roles/permissions (drives the `RoleRoute`/backend permission checks in §3/§4).
- User management, doctor management, department & service management.
- Appointment overview with status management.
- Billing/payment overview.
- Website content management: banners, services, doctors, departments, FAQs, notices (feeds the public site in §7).
- Reports & analytics — charts must be meaningful (trend over time, breakdown by department/status), not decorative.
- Audit/activity log viewer.
- System settings, permission matrix / role configuration, profile.

## 9. Admin/Staff Dashboard

- Operational KPI dashboard.
- Patient management (create/view/edit/search/status), doctor management, department management.
- Appointment management across `pending/confirmed/completed/cancelled`, with per-patient appointment history.
- Billing/invoice records.
- Contact/enquiry management.
- Notices/content where permission allows.
- Reports, profile, password/security settings.

## 10. User/Patient Dashboard

- Dashboard: upcoming appointment + recent activity.
- Profile management.
- Browse doctors/departments, book appointment (client-side validation mirrors backend rules — slot availability, no double-booking — but the booking itself is always re-validated server-side).
- View / reschedule / cancel appointment, subject to business rules (e.g., no cancellation within X hours — surfaced as a disabled state with an explanatory tooltip, not just a silent failure).
- My Appointments with a visual status timeline.
- Billing/invoices/payment status.
- Notifications (read/unread).
- Basic medical/visit history display only where appropriate (scoped strictly to the patient's own record).
- Change password, account settings.

---

## 11. Forms, Validation & Accessibility

- Client-side validation on every form (required fields, formats, ranges) as a UX layer — **never** a substitute for backend validation.
- Accessible forms: labeled inputs, visible focus states, keyboard-navigable modals/menus, sufficient touch targets on mobile.
- Confirmation dialogs before destructive actions (deactivate user, delete record, cancel appointment).
- Inline field-level error messages sourced from the backend's structured validation response when present, falling back to client-side messages otherwise.

---

## 12. Environment & Deployment

- `.env.example`: `VITE_API_BASE_URL=http://localhost:5000/api`
- Production build points at the deployed backend URL via the same env var, set per-environment on Vercel/Netlify (or equivalent).
- Verify CORS alignment with the backend's `CORS_ORIGIN` before/after deploy.

---

## 13. Bonus Additions (frontend side, optional)

- Doctor-facing dashboard (own schedule/appointments) if the Doctor role is implemented.
- Real-time notification updates via Socket.IO client instead of polling.
- Debounced search with advanced filters on doctors/patients/appointments lists.
- PDF invoice download/view.
- Basic component/unit tests (React Testing Library) for auth guards and the booking form.

---

## 14. Acceptance Checklist (frontend-relevant subset)

- [ ] All three dashboards render only for their authorized role; unauthorized access shows a clear not-authorized view, not a broken page.
- [ ] Session survives a full page refresh (silent refresh-token flow).
- [ ] Every API-driven screen has distinct loading, empty, success, and error states.
- [ ] Public site content sections (home highlights, departments, doctors, services, notices, FAQ) are backend-driven.
- [ ] Booking flow prevents obviously invalid submissions client-side and gracefully surfaces backend rejections (e.g., slot taken).
- [ ] Fully responsive across mobile/tablet/desktop, including all tables.
- [ ] Design system (color, contrast, depth, micro-interactions) applied consistently rather than left at framework defaults.
