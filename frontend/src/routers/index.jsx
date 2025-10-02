import { createBrowserRouter } from "react-router-dom";
import AppPatientLayout from "../layouts/AppPatientLayout";
import AppDoctorLayout from "../layouts/AppDoctorLayout";
import AppAdminLayout from "../layouts/AppAdminLayout";

import Login from "../pages/LoginPage";
import Register from "../pages/Register";

import HomePage from "../pages/Patient/HomePage";
import SpecialtyList from "../pages/Patient/SpecialtyList";
import SpecialtyDetail from "../pages/Patient/SpecialtyDetail";
import ServiceDetail from "../pages/Patient/ServiceDetail";
import DoctorDetail from "../pages/Patient/DoctorDetail";
import AppointmentDetail from "../pages/Patient/AppointmentDetail";
import PatientAppointments from "../pages/Patient/PatientAppointments";
import ProfilePage from "../pages/Patient/ProfilePage";
import ResAppointment from "../pages/Patient/ResAppointment";
import AppointmentHistory from "../pages/Patient/AppointmentHistory";
import HistoryDetail from "../pages/Patient/HistoryDetail";
import EditProfile from "../pages/Patient/EditProfile";
import ChangePassword from "../pages/Patient/ChangePassword";

import ScheduleManagement from "../pages/Doctor/ScheduleManagementPage";
import DoctorSchedule from "../pages/Doctor/DoctorSchedulePage";
import HistoryList from "../pages/Doctor/HistoryListPage";
import HomeDoctor from "../pages/Doctor/HomeDoctorPage";
import AppointmentsList from "../pages/Doctor/AppointmentsList";
import DoctorProfile from "../pages/Doctor/DoctorProfilePage";
import EditDoctorProfile from "../pages/Doctor/EditDoctorProfile";
import DoctorAppointmentDetail from "../pages/Doctor/DoctorAppointmentDetail";
import DoctorDayOffPage from "../pages/Doctor/DoctorDayOffPage";

import AdminDashboard from "../pages/Admin/AdminDashboardPage";
import DoctorList from "../pages/Admin/ManageDoctorsPage";
import DoctorFormPage from "../pages/Admin/DoctorFormPage";
import ManagePatientsPage from "../pages/Admin/ManagePatientsPage";
import PatientHistoryPage from "../pages/Admin/PatientHistoryPage";
import AdminAppointmentDetail from "../pages/Admin/AdminAppointmentDetail";
import PendingAppointments from "../pages/Admin/PendingAppointmentPage";
import ServiceList from "../pages/Admin/ManageServicesPage";
import AdminServiceDetail from "../pages/Admin/AdminServiceDetailPage";
import AdminServiceCreate from "../pages/Admin/AdminServiceCreate";
import AdminServiceEdit from "../pages/Admin/AdminServiceEdit";
import AdminSpecialtyList from "../pages/Admin/ManageSpecialtiesPage";
import AdminSpecialtyCreate from "../pages/Admin/AdminSpecialtyCreate";
import AdminSpecialtyEdit from "../pages/Admin/AdminSpecialtyEdit";
import AdminList from "../pages/Admin/AdminList";
import AddAdmin from "../pages/Admin/AddAdmin";
import EditAdmin from "../pages/Admin/EditAdmin";
import ServiceDoctors from "../pages/Admin/ServiceDoctors";
import DoctorSchedule1 from "../pages/Admin/testTaoLich";
import AdminDayOffPage from "../pages/Admin/AdminDayOffPage";
import AdminAppointmentsPage from "../pages/Admin/AdminAppointmentsPage";
import AdminScheduleView from "../pages/Admin/AdminScheduleView";

import { ProtectedRoute } from "../components/Patient/ProtectedRoute";

import "../../src/index.css";
import PaymentSuccess from "../pages/Patient/PaymentSuccess";

const router = createBrowserRouter([
  // Patient routes
  {
    path: "/",
    element: <AppPatientLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "chuyen-khoa", element: <SpecialtyList /> },
      { path: "chuyen-khoa/:id/dich-vu", element: <SpecialtyDetail /> },
      { path: "dich-vu/:id/bac-si", element: <ServiceDetail /> },
      { path: "bac-si/:id", element: <DoctorDetail /> },

      {
        element: <ProtectedRoute allowedRoles={["patient"]} />,
        children: [
          { path: "thong-tin-ca-nhan", element: <ProfilePage /> },
          { path: "thay-doi-thong-tin", element: <EditProfile /> },
          { path: "doi-mat-khau", element: <ChangePassword /> },
          { path: "lich-su-kham", element: <AppointmentHistory /> },
          { path: "chi-tiet-kham/:id", element: <HistoryDetail /> },
          { path: "doi-lich-kham/:id", element: <ResAppointment /> },
          { path: "lich-hen/:id", element: <AppointmentDetail /> },
          { path: "benh-nhan/:id", element: <PatientAppointments /> },
          {
            path: "thanh-toan-thanh-cong/:appointmentId",
            element: <PaymentSuccess />,
          },
          {
            path: "thanh-toan-that-bai/:appointmentId",
            element: <h1> Lỗi</h1>,
          },
        ],
      },

      { path: "dang-nhap", element: <Login /> },
      { path: "dang-ky", element: <Register /> },
    ],
  },

  // Doctor routes
  {
    path: "bac-si",
    element: <ProtectedRoute allowedRoles={["doctor"]} />,
    children: [
      {
        element: <AppDoctorLayout />,
        children: [
          { index: true, path: "trang-chu", element: <HomeDoctor /> },
          { path: "thoi-khoa-bieu", element: <DoctorSchedule /> },
          {
            path: "lich-hen",
            children: [
              { index: true, element: <AppointmentsList /> },
              { path: ":id", element: <DoctorAppointmentDetail /> },
            ],
          },
          { path: "lich-trinh", element: <ScheduleManagement /> },
          { path: "lich-su-kham", element: <HistoryList /> },
          { path: "ngay-nghi", element: <DoctorDayOffPage /> },
          { path: "thong-tin-ca-nhan", element: <DoctorProfile /> },
          { path: "chinh-sua-thong-tin", element: <EditDoctorProfile /> },
        ],
      },
    ],
  },

  // Admin routes
  {
    path: "admin",
    element: <ProtectedRoute allowedRoles={["admin", "super_admin"]} />,
    children: [
      {
        element: <AppAdminLayout />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: "benh-nhan", element: <ManagePatientsPage /> },
          { path: "bac-si", element: <DoctorList /> },
          { path: "bac-si/tao-bac-si", element: <DoctorFormPage /> },
          { path: "bac-si/lich-lam-viec", element: <AdminScheduleView /> },
          { path: "bac-si/ngay-nghi-phep", element: <AdminDayOffPage /> },
          { path: "sua-bac-si/:id", element: <DoctorFormPage /> },
          {
            path: "benh-nhan/:patientId/lich-su-kham",
            element: <PatientHistoryPage />,
          },
          {
            path: "lich-hen/:id/lich-su-kham",
            element: <AdminAppointmentDetail />,
          },
          { path: "dich-vu", element: <ServiceList /> },
          { path: "dich-vu/:id", element: <AdminServiceDetail /> },
          { path: "dich-vu/tao-dich-vu", element: <AdminServiceCreate /> },
          { path: "dich-vu/sua-dich-vu/:id", element: <AdminServiceEdit /> },
          { path: "chuyen-khoa", element: <AdminSpecialtyList /> },
          {
            path: "chuyen-khoa/tao-chuyen-khoa",
            element: <AdminSpecialtyCreate />,
          },
          {
            path: "chuyen-khoa/sua-chuyen-khoa/:id",
            element: <AdminSpecialtyEdit />,
          },
          { path: "quan-ly-admin/them-admin", element: <AddAdmin /> },
          { path: "quan-ly-admin/sua-admin/:id", element: <EditAdmin /> },
          { path: "quan-ly-admin", element: <AdminList /> },
          { path: "dich-vu/bac-si", element: <ServiceDoctors /> },
          { path: "lich-kham", element: <AdminAppointmentsPage /> },
          { path: "lich-kham/khung-gio", element: <DoctorSchedule1 /> },
          { path: "lich-kham/cho-xac-nhan", element: <PendingAppointments /> },
        ],
      },
    ],
  },

  // Not found
  { path: "*", element: <h1>Not Found</h1> },
]);

export default router;
