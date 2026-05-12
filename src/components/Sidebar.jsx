import React from "react";
import Crewmate from "./Crewmate";

export default function Sidebar({ user, activeKey, onSelect, onLogout }) {
  const xpFillWidth = Math.min(((user?.xp || 0) % 500) / 5, 100);

  return (
    <nav className="sidebar">
      <div className="sb-logo">
        <div id="sbCrew" style={{ width: "32px", height: "38px", flexShrink: 0 }}>
          <Crewmate color={user?.avatarColor || "#38fedc"} size={32} />
        </div>
        <div className="sb-logo-txt">
          CODE<b>CREW</b>
        </div>
      </div>
      <div className="sb-user">
        <div className="sb-avatar" id="sbAvatar">
          <Crewmate color={user?.avatarColor || "#c51111"} size={45} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <span className="sb-uname" id="sbName">
            {user?.username?.toUpperCase() || "CREWMATE"}
          </span>
          <span className="sb-xp" id="sbXP">
            {user?.xp || 0} XP
          </span>
          <div className="xp-bar">
            <div
              className="xp-fill"
              id="xpFill"
              style={{ width: `${xpFillWidth}%` }}
            ></div>
          </div>
        </div>
      </div>
      <div className="sb-nav">
        <span className="sb-lbl">MAIN</span>
        <button
          className={`nav-btn ${activeKey === "dashboard" ? "active" : ""}`}
          onClick={() => onSelect("dashboard")}
        >
          <span className="ni">🏠</span>DASHBOARD
        </button>
        <button
          className={`nav-btn ${activeKey === "mcq" ? "active" : ""}`}
          onClick={() => onSelect("mcq")}
        >
          <span className="ni">❓</span>MCQ BATTLE
        </button>
        <button
          className={`nav-btn ${activeKey === "levels" ? "active" : ""}`}
          onClick={() => onSelect("levels")}
        >
          <span className="ni">🗺️</span>LEVEL MAP
        </button>
        <button
          className={`nav-btn ${activeKey === "flashcards" ? "active" : ""}`}
          onClick={() => onSelect("flashcards")}
        >
          <span className="ni">⚡</span>FLASHCARDS
        </button>
        <span className="sb-lbl">PROGRESS</span>
        <button
          className={`nav-btn ${activeKey === "daily-challenge" ? "active" : ""}`}
          onClick={() => onSelect("daily-challenge")}
        >
          <span className="ni">📅</span>DAILY CHALLENGE
        </button>
        <button
          className={`nav-btn ${activeKey === "notes" ? "active" : ""}`}
          onClick={() => onSelect("notes")}
        >
          <span className="ni">📝</span>MY NOTES
        </button>
        <button
          className={`nav-btn ${activeKey === "certs" ? "active" : ""}`}
          onClick={() => onSelect("certs")}
        >
          <span className="ni">🏆</span>CERTIFICATES
        </button>
        <button
          className={`nav-btn ${activeKey === "profile" ? "active" : ""}`}
          onClick={() => onSelect("profile")}
        >
          <span className="ni">👤</span>PROFILE
        </button>
        <span className="sb-lbl">ACCOUNT</span>
        <button className="nav-btn" onClick={onLogout}>
          <span className="ni">🚪</span>LOGOUT
        </button>
      </div>
    </nav>
  );
}
