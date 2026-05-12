import { useTheme } from "../context/ThemeContext";

export default function DashboardLayout({ sidebar, title, xp, streak, children }) {
  const { toggleTheme } = useTheme();

  return (
    <div className="dashboard-wrapper" style={{ display: "flex", width: "100%", minHeight: "100vh" }}>
      {sidebar}
      <div className="topbar">
        <div className="tb-title" id="tbTitle">{title}</div>
        <div className="tb-right">
          <div className="streak-pill" id="streakPill">🔥 {streak || 0} DAYS</div>
          <div 
            id="tbXP"
            style={{
              padding: ".26rem .65rem",
              background: "rgba(0,180,216,.08)",
              border: "1px solid var(--cyan)",
              borderRadius: "6px",
              fontFamily: "'Share Tech Mono'",
              fontSize: ".72rem",
              color: "var(--cyan)"
            }}
          >
            ⚡ {xp || 0} XP
          </div>
          <button className="theme-btn" onClick={toggleTheme} title="Toggle theme"></button>
        </div>
      </div>
      <div className="main">{children}</div>
    </div>
  );
}
