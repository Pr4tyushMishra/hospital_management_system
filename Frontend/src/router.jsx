import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

// Layouts & Guards
import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './features/auth/ProtectedRoute';
import RoleRoute from './features/auth/RoleRoute';
import GuestRoute from './features/auth/GuestRoute';
import UnauthorizedPage from './features/auth/UnauthorizedPage';

// Public Pages
import HomePage from './features/public/HomePage';
import AboutPage from './features/public/AboutPage';
import DepartmentsPage from './features/public/DepartmentsPage';
import DepartmentDetailPage from './features/public/DepartmentDetailPage';
import DoctorsPage from './features/public/DoctorsPage';
import DoctorDetailPage from './features/public/DoctorDetailPage';
import ServicesPage from './features/public/ServicesPage';
import BookAppointmentPage from './features/public/BookAppointmentPage';
import ContactPage from './features/public/ContactPage';
import FAQPage from './features/public/FAQPage';
import NoticesPage from './features/public/NoticesPage';
import { PrivacyPage, TermsPage } from './features/public/LegalPages';

// Auth Pages
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';

// Super Admin Module
import SuperAdminDashboard from './features/super-admin/SuperAdminDashboard';
import AdminManagement from './features/super-admin/AdminManagement';
import UserManagement from './features/super-admin/UserManagement';
import PermissionMatrix from './features/super-admin/PermissionMatrix';
import DepartmentManagement from './features/super-admin/DepartmentManagement';
import DoctorManagement from './features/super-admin/DoctorManagement';
import ServicesManagement from './features/super-admin/ServicesManagement';
import AppointmentManagement from './features/super-admin/AppointmentManagement';
import InvoiceManagement from './features/super-admin/InvoiceManagement';
import ContentManagement from './features/super-admin/ContentManagement';
import ReportsAnalytics from './features/super-admin/ReportsAnalytics';
import AuditLogs from './features/super-admin/AuditLogs';
import SystemSettings from './features/super-admin/SystemSettings';

// Admin / Staff Module
import AdminDashboard from './features/admin/AdminDashboard';
import PatientManagement from './features/admin/PatientManagement';
import DoctorSchedule from './features/admin/DoctorSchedule';
import AppointmentDesk from './features/admin/AppointmentDesk';
import BillingDesk from './features/admin/BillingDesk';
import EnquiryManagement from './features/admin/EnquiryManagement';
import StaffReports from './features/admin/StaffReports';
import StaffProfile from './features/admin/StaffProfile';

// Patient Module
import PatientDashboard from './features/patient/PatientDashboard';
import BrowseDoctors from './features/patient/BrowseDoctors';
import MyAppointments from './features/patient/MyAppointments';
import PatientInvoices from './features/patient/PatientInvoices';
import PatientNotifications from './features/patient/PatientNotifications';
import PatientProfile from './features/patient/PatientProfile';
import AccountSettings from './features/patient/AccountSettings';

export const router = createBrowserRouter([
  // 1. Public Routes
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'departments', element: <DepartmentsPage /> },
      { path: 'departments/:id', element: <DepartmentDetailPage /> },
      { path: 'doctors', element: <DoctorsPage /> },
      { path: 'doctors/:id', element: <DoctorDetailPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'appointment', element: <BookAppointmentPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'faq', element: <FAQPage /> },
      { path: 'notices', element: <NoticesPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: 'terms', element: <TermsPage /> },
      {
        path: 'login',
        element: (
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        ),
      },
      {
        path: 'register',
        element: (
          <GuestRoute>
            <RegisterPage />
          </GuestRoute>
        ),
      },
      { path: 'unauthorized', element: <UnauthorizedPage /> },
    ],
  },

  // 2. Super Admin Dashboard Routes
  {
    path: '/super-admin',
    element: (
      <ProtectedRoute>
        <RoleRoute allowedRoles={['super_admin']}>
          <DashboardLayout />
        </RoleRoute>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <SuperAdminDashboard /> },
      { path: 'admins', element: <AdminManagement /> },
      { path: 'users', element: <UserManagement /> },
      { path: 'permissions', element: <PermissionMatrix /> },
      { path: 'departments', element: <DepartmentManagement /> },
      { path: 'doctors', element: <DoctorManagement /> },
      { path: 'services', element: <ServicesManagement /> },
      { path: 'appointments', element: <AppointmentManagement /> },
      { path: 'invoices', element: <InvoiceManagement /> },
      { path: 'content', element: <ContentManagement /> },
      { path: 'reports', element: <ReportsAnalytics /> },
      { path: 'audit', element: <AuditLogs /> },
      { path: 'settings', element: <SystemSettings /> },
    ],
  },

  // 3. Admin / Staff Dashboard Routes
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <RoleRoute allowedRoles={['admin', 'super_admin']}>
          <DashboardLayout />
        </RoleRoute>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'patients', element: <PatientManagement /> },
      { path: 'doctors', element: <DoctorSchedule /> },
      { path: 'appointments', element: <AppointmentDesk /> },
      { path: 'billing', element: <BillingDesk /> },
      { path: 'enquiries', element: <EnquiryManagement /> },
      { path: 'reports', element: <StaffReports /> },
      { path: 'profile', element: <StaffProfile /> },
    ],
  },

  // 4. Patient Self-Service Portal Routes
  {
    path: '/patient',
    element: (
      <ProtectedRoute>
        <RoleRoute allowedRoles={['patient', 'admin', 'super_admin']}>
          <DashboardLayout />
        </RoleRoute>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <PatientDashboard /> },
      { path: 'book', element: <BookAppointmentPage /> },
      { path: 'doctors', element: <BrowseDoctors /> },
      { path: 'appointments', element: <MyAppointments /> },
      { path: 'billing', element: <PatientInvoices /> },
      { path: 'notifications', element: <PatientNotifications /> },
      { path: 'profile', element: <PatientProfile /> },
      { path: 'settings', element: <AccountSettings /> },
    ],
  },

  // Fallback Wildcard
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export default router;
