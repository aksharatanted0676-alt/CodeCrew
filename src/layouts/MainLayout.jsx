import React from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Sidebar from "../components/Sidebar";
import { useGame } from "../context/GameContext";
import { clearCurrentUser, getCurrentUser } from "../services/storage";

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { progress } = useGame();
  const user = getCurrentUser();

  if (!user) return null;

  // Map path to title
  const getTitle = () => {
    if (location.pathname.startsWith("/dashboard")) return "DASHBOARD";
    if (location.pathname.startsWith("/levels")) {
      const lang = location.pathname.split("/")[2];
      return `${lang?.toUpperCase()} MISSION MAP`;
    }
    return "CODE CREW";
  };

  return (
    <DashboardLayout
      title={getTitle()}
      xp={progress.xp}
      streak={progress.streak}
      sidebar={
        <Sidebar
          user={{ ...user, xp: progress.xp, level: progress.level, streak: progress.streak }}
          activeKey={location.pathname.includes("dashboard") ? "dashboard" : ""}
          onSelect={(key) => navigate(`/${key}`)}
          onLogout={() => {
            clearCurrentUser();
            navigate("/auth");
          }}
        />
      }
    >
      <Outlet />
    </DashboardLayout>
  );
}
