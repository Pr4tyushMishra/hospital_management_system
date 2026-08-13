# CarePulse Hospital Management System (HMS) — Frontend

A comprehensive, enterprise-grade Hospital Management System frontend built with **React**, **Vite**, **React Router**, and a **60/30/10 Clinical Design System**.

---

## Features & Architecture

### 1. Object-Oriented Design (OOP)
- **Base API Layer**: Standardized abstract `BaseApiService` with specialized domain subclasses (`AuthService`, `PatientsService`, `DoctorsService`, `AppointmentsService`, `InvoicesService`, etc.).
- **Domain Entity Models**: Typed models (`UserModel`, `PatientModel`, `DoctorModel`, `AppointmentModel`, `InvoiceModel`) encapsulating business logic.
- **Storage & Errors**: Encapsulated `StorageService` and `AppError` custom error class hierarchy.

### 2. Fault Containment (Resilience)
- **Hierarchical `ErrorBoundary`**: Root-level, route-level, and widget-level error boundaries ensuring that any failure in one widget or dashboard card does not compromise other components or pages.

### 3. Role-Based Portals
- **Public Portal**: Hospital overview, clinical departments, doctor directory with search/filters, service pricing catalog, interactive appointment booking wizard, contact enquiry form, FAQs, notices.
- **Super Admin Dashboard (`/super-admin`)**: Executive KPIs, Admin & staff management, User directory, RBAC permission matrix, Master management (Departments, Doctors, Services, Appointments, Billing), Content management, Reports & analytics, Security audit logs, System settings.
- **Admin / Staff Dashboard (`/admin`)**: Daily operational census, Patient registry, Doctor schedules, Appointment desk (triage & state machine transitions), Cashier billing desk, Patient enquiries CRM, Staff reports.
- **User / Patient Portal (`/patient`)**: Health dashboard with next visit tracker, Browse doctors, My Appointments with visual lifecycle timeline & cancellation policy enforcement, Invoices & printable statements, Notification center, Demographic profile.

---

## Quick Start

### 1. Install Dependencies
```bash
cd Frontend
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

### 3. Run Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 4. Build for Production
```bash
npm run build
```

---

## Demo Evaluation Credentials

On the `/login` screen, use the **1-Click Quick Evaluation Buttons** or the following demo accounts:

| Portal | Demo Email | Role |
|---|---|---|
| **Super Admin** | `superadmin@demo.com` | `super_admin` |
| **Admin / Staff** | `admin@demo.com` | `admin` |
| **Patient** | `patient@demo.com` | `patient` |
