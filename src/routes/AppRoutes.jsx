import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AuthPage from "../pages/AuthPage";
import Dashboard from "../pages/Dashboard";
import LevelMapPage from "../pages/LevelMapPage";
import MainLayout from "../layouts/MainLayout";
import { getCurrentUserName } from "../services/storage";

function PrivateRoute({ children }) {
  return getCurrentUserName() ? children : <Navigate to="/auth" replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth" element={<AuthPage />} />
      
      <Route
        element={
          <PrivateRoute>
            <MainLayout />
          </PrivateRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/levels/:language" element={<LevelMapPage />} />
        <Route path="/levels" element={<Navigate to="/levels/python" replace />} />
        <Route path="/mcq" element={<Dashboard />} />
        <Route path="/flashcards" element={<Dashboard />} />
        <Route path="/daily-challenge" element={<Dashboard />} />
        <Route path="/notes" element={<Dashboard />} />
        <Route path="/certs" element={<Dashboard />} />
        <Route path="/profile" element={<Dashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
