import { Routes, Route, Navigate } from "react-router-dom";
import RoleProtectedRoute from "./RoleProtectedRoute";
import { ROLES } from "../services/authService";
import LoginPage from "../pages/Placement/PlacementLogin";
import PlacementDashboard from "../pages/Placement/DashboardPage";
import StudentInterview from "../pages/Placement/StudentInterview";
import InterviewResultDetailsPage from "../pages/InterviewResultDetailsPage";
import PlacementPage from "../pages/Placement/PlacementManagePage";
import NotificationPage from "../pages/Placement/NotificationPage";



export default function PlacementRoutes(){

        return(
        <Routes> 

            <Route
                    path="/"
                    element={<LoginPage />}
                  />


            {/* /placement/dashboard */}
                  <Route
                    path="/dashboard"
                    element={
                      <RoleProtectedRoute role={ROLES.PLACEMENT}>
                        <PlacementDashboard />
                      </RoleProtectedRoute>
                    }
                  />


                   {/* student interview deatils */}

        <Route
                path="/student/:studentId"
                element={
                  <RoleProtectedRoute role={ROLES.PLACEMENT}>
                    <StudentInterview />
                  </RoleProtectedRoute>
                }
              />

      {/* placement/students/STU001/interviews/INT002 */}
               <Route
                path="/students/:studId/interviews/:id"
                element={
                  <RoleProtectedRoute role={ROLES.PLACEMENT}>
                    <InterviewResultDetailsPage />
                  </RoleProtectedRoute>
                }
              />


              {/* //Inactive batch   same as active(dashboard)  */}


              <Route
                    path="/Inactive"
                    element={
                      <RoleProtectedRoute role={ROLES.PLACEMENT}>
                        <PlacementDashboard />
                      </RoleProtectedRoute>
                    }
                  />


                  {/* placement page */}
                   <Route
                    path="/placementmanage"
                    element={
                      <RoleProtectedRoute role={ROLES.PLACEMENT}>
                        <PlacementPage />
                      </RoleProtectedRoute>
                    }
                  />

                  {/* notification */}
                  <Route
                    path="/notifications"
                    element={
                      <RoleProtectedRoute role={ROLES.PLACEMENT}>
                        <NotificationPage />
                      </RoleProtectedRoute>
                    }
                  />



                  <Route path="*" element={<Navigate to="/placement" replace />} />
        </Routes>

       




        )

}