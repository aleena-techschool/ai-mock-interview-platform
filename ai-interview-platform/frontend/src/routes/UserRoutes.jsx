import { Routes, Route, Navigate } from "react-router-dom";
import RoleProtectedRoute from "./RoleProtectedRoute";
import { ROLES } from "../services/authService";

import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import InterviewsPage from "../features/interviews/InterviewsPage";
import InterviewPreparePage from "../features/interviews/InterviewPreparePage";
import InterviewSessionPage from "../features/interviews/InterviewSessionPage";
import SettingsPage from "../pages/SettingsPage";
import InterviewHistoryPage from "../pages/InterviewHistoryPage";
import InterviewResultDetailsPage from "../pages/InterviewResultDetailsPage";
import QuestionBankPage from "../pages/QuestionBankPage";
import ResumeAnalyzerPage from "../pages/ResumeAnalyzerPage";
import RoadmapPage from "../pages/RoadMapPage";
import NotificationPage from "../pages/NotificationPage";


export default function UserRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/dashboard"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <DashboardPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/interviews"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <InterviewsPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/interviews/:id/prepare"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <InterviewPreparePage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/interviews/:id/session"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <InterviewSessionPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/settings/*"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <SettingsPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <InterviewHistoryPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/history/:id"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <InterviewResultDetailsPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/resume"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <ResumeAnalyzerPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/questions"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <QuestionBankPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/roadmap"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <RoadmapPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/notifications"
        element={
          <RoleProtectedRoute role={ROLES.STUDENT}>
            <NotificationPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/start-interview"
        element={<Navigate to="/interviews" replace />}
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}