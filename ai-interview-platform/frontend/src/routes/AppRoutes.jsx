import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Each portal is its own chunk, so a student never downloads the admin code.
const UserRoutes = lazy(() => import("./UserRoutes"));
const AdminRoutes = lazy(() => import("./AdminRoutes"));
const PlacementRoutes = lazy(() => import("./PlacementRoutes"));
const TrainerRoutes = lazy(() => import("./TrainerRoutes"));

function PageLoader() {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="h-8 w-8 rounded-full border-2 border-green-200 border-t-green-600 animate-spin" />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="/placement/*" element={<PlacementRoutes />} />
        <Route path="/trainer/*" element={<TrainerRoutes />} />
        <Route path="/*" element={<UserRoutes />} />
      </Routes>
    </Suspense>
  );
}
