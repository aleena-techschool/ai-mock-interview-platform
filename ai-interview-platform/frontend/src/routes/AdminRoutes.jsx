import { Routes, Route, Navigate } from "react-router-dom";
import RoleProtectedRoute from "./RoleProtectedRoute";
import { ROLES } from "../services/authService";

import AdminLoginPage from "../pages/Admin/AdminLoginPage";
import AdminDashboardPage from "../pages/Admin/AdminDashboardPage";
import StudentManagePage from "../pages/Admin/StudentManagePage";
import AddStudentPage from "../pages/Admin/AddStudentPage";
import MentorManagement from "../pages/Admin/MentorManagement";
import MentorDetails from "../pages/Admin/MentorDetails";
import PlacementManagement from "../pages/Admin/PlacementManagement";
import PlacedStudents from "../pages/Admin/PlacedStudents";
import ReportPage from "../pages/Admin/ReportPage";
import StudentReport from "../pages/Admin/StudentReport";
import MentorReport from "../pages/Admin/MentorReport";
import PlacementReportPage from "../pages/Admin/PlacementReportPage";
import PlatformAnalytics from "../pages/Admin/PlatfromAnalyticsPage";
import NotoficationPage from "../pages/Admin/NotificationPage";







export default function AdminRoutes() {
  return (
    <Routes>

      {/* /admin */}
      <Route
        path="/"
        element={<AdminLoginPage />}
      />

      {/* /admin/dashboard */}
      <Route
        path="/dashboard"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <AdminDashboardPage />
          </RoleProtectedRoute>
        }
      />


      {/* admin/studentmanagement */}
      <Route
        path="/student-management"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <StudentManagePage />
          </RoleProtectedRoute>
        }
      />


      {/* /admin/add-student */}
      <Route
        path="/add-student"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <AddStudentPage />
          </RoleProtectedRoute>
        }
      />

      {/* admin/studentmanagement */}
      <Route
        path="/mentor-management"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <MentorManagement />
          </RoleProtectedRoute>
        }
      />

      {/* admin/studentmanagement */}
      <Route
        path="/mentor-details/:mentorId"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <MentorDetails />
          </RoleProtectedRoute>
        }
      />

      {/* /admin/placement-management */}
      <Route
        path="/placement-management"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <PlacementManagement />
          </RoleProtectedRoute>
        }
      />

       {/* /admin/placement-Batch */}
      <Route
        path="/batch/:batchId"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <PlacedStudents />
          </RoleProtectedRoute>
        }
      />


      <Route
        path="/reports"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <ReportPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/student-report"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <StudentReport />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/mentor-report"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <MentorReport />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/placement-report"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <PlacementReportPage />
          </RoleProtectedRoute>
        }
      />


      <Route
        path="/report/:batchId"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <PlacedStudents />
          </RoleProtectedRoute>
        }
      />
    {/* platform-analytics */}
    <Route
        path="/platform-analytics"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <PlatformAnalytics />
          </RoleProtectedRoute>
        }
      />


      {/* NotificationsPage */}

      <Route
        path="/notifications"
        element={
          <RoleProtectedRoute role={ROLES.ADMIN}>
            <NotoficationPage />
          </RoleProtectedRoute>
        }
      />

      {/* Unknown admin route */}
      <Route
        path="*"
        element={<Navigate to="/admin" replace />}
      />

    </Routes>
  );
}