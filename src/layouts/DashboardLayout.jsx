import { useTheme } from "../context/ThemeContext";

export default function DashboardLayout({ sidebar, title, xp, streak, children }) {
  const { theme, toggleTheme, soundEnabled, toggleSound } = useTheme();

  return (
    <div className="dashboard-wrapper" style={{ display: "flex", width: "100%", minHeight: "100vh" }}>
      {sidebar}
      <div className="topbar">
        <div className="tb-title" id="tbTitle">{title}</div>
        <div className="tb-right">
          <div className="streak-pill" id="streakPill">
            <span className="px-icon-text" style={{marginRight: '8px', fontSize: '10px'}}>FIRE</span>
            {streak || 0} DAYS
          </div>
          <div 
            id="tbXP"
            style={{
              padding: ".26rem .65rem",
              background: "rgba(0,180,216,.08)",
              border: "4px solid #000",
              boxShadow: "4px 4px 0 #000",
              color: "#000",
              backgroundColor: "#fff",
              fontFamily: "'Press Start 2P'",
              fontSize: "10px",
              display: "flex",
              alignItems: "center"
            }}
          >
            <span className="px-icon-text" style={{marginRight: '8px', fontSize: '10px'}}>XP</span>
            {xp || 0}
          </div>
          <button className="theme-btn" onClick={toggleSound} title="Toggle sound" style={{ padding: "8px 12px", marginLeft: "10px" }}>
            VOL: {soundEnabled ? "ON" : "OFF"}
          </button>
          <button className="theme-btn" onClick={toggleTheme} title="Toggle theme" style={{ padding: "8px 12px", marginLeft: "10px" }}>
            {theme === "dark" ? "LIGHT" : "DARK"}
          </button>
        </div>
      </div>
      <div className="main">{children}</div>
    </div>
  );
}
