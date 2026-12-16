import { Routes, Route, Navigate } from "react-router-dom";
import RoleProtectedRoute from "./RoleProtectedRoute";
import { ROLES } from "../services/authService";

import TrainerLoginPage from "../pages/Trainer/LoginPage";
import TrainerDashboard from "../pages/Trainer/DashboardPage";
import BatchDetails from "../features/Trainer/dashboard/BatchDetails";
import StudentInterview from "../pages/Placement/StudentInterview";
import CompletedBatch from "../pages/Trainer/completedBatch";
import PlacedstudentPage from "../pages/Trainer/PlacedstudentPage";
import InterviewResultDetailsPage from "../pages/InterviewResultDetailsPage";
import NotificationPage from "../pages/Trainer/NotificationPage";





export default function TrainerRoutes(){

    return(
        <Routes>
            {/* --------------------LOGIN--------------------- */}
            <Route
                    path="/"
                    element={<TrainerLoginPage />}
                  />

            {/* ---------------------------DASDHBOARD--------------------- */}
<Route
        path="/dashboard"
        element={
          <RoleProtectedRoute role={ROLES.TRAINER}>
            <TrainerDashboard />
          </RoleProtectedRoute>
        }
      />

      {/* ------------------------------BATCH DETAILS----------------------------------------- */}
<Route
        path="/batches/:batchId"
        element={
          <RoleProtectedRoute role={ROLES.TRAINER}>
            <BatchDetails />
          </RoleProtectedRoute>
        }
      />

          {/* -----------------------------STUDENT DETAILS------------------------ */}
    <Route
                    path="/student/:studentId"
                    element={
                      <RoleProtectedRoute role={ROLES.TRAINER}>
                        <StudentInterview />
                      </RoleProtectedRoute>
                    }
                  />

                  {/* ------------------------------INTERVIEW DETAISL-------------------- */}
 <Route
                path="/students/:studId/interviews/:id"
                element={
                  <RoleProtectedRoute role={ROLES.TRAINER}>
                    <InterviewResultDetailsPage />
                  </RoleProtectedRoute>
                }
              />

                  {/* -----------------------------COMPLETED BATCH DETAILS--------------- */}
            <Route
                    path="/inactive/"
                    element={
                      <RoleProtectedRoute role={ROLES.TRAINER}>
                        <CompletedBatch />
                      </RoleProtectedRoute>
                    }
                  />

                      {/* -----------------------------PLACED STUDENTS DETAILS--------------- */}
            <Route
                    path="/placementmanage/"
                    element={
                      <RoleProtectedRoute role={ROLES.TRAINER}>
                        <PlacedstudentPage />
                      </RoleProtectedRoute>
                    }
                  />

                           {/* -----------------------------NOTIFICATION--------------- */}
            <Route
                    path="/notifications"
                    element={
                      <RoleProtectedRoute role={ROLES.TRAINER}>
                        <NotificationPage />
                      </RoleProtectedRoute>
                    }
                  />


                 <Route path="*" element={<Navigate to="/trainer" replace />} /> 
        </Routes>

    
    
      )
}