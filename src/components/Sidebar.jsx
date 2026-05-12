import React from "react";
import Crewmate from "./Crewmate";
import { SpaceshipSprite, AlienSprite, HeartSprite, StarSprite, CloudSprite } from "./PixelSprites";

export default function Sidebar({ user, activeKey, onSelect, onLogout }) {
  const xpFillWidth = Math.min(((user?.xp || 0) % 500) / 5, 100);

  return (
    <nav className="sidebar">
      <div className="sb-logo" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px' }}>
        <SpaceshipSprite size={2} />
        <div className="sb-logo-txt">
          CODECREW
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
          <span className="ni px-ni" style={{display: 'flex', alignItems: 'center'}}><SpaceshipSprite size={1} /></span> DASHBOARD
        </button>
        <button
          className={`nav-btn ${activeKey === "mcq" ? "active" : ""}`}
          onClick={() => onSelect("mcq")}
        >
          <span className="ni px-ni" style={{display: 'flex', alignItems: 'center'}}><AlienSprite size={1} /></span> MCQ BATTLE
        </button>
        <button
          className={`nav-btn ${activeKey === "levels" ? "active" : ""}`}
          onClick={() => onSelect("levels")}
        >
          <span className="ni px-ni" style={{display: 'flex', alignItems: 'center'}}><StarSprite size={2} /></span> LEVEL MAP
        </button>
        <button
          className={`nav-btn ${activeKey === "flashcards" ? "active" : ""}`}
          onClick={() => onSelect("flashcards")}
        >
          <span className="ni px-ni" style={{display: 'flex', alignItems: 'center'}}><HeartSprite size={2} /></span> FLASHCARDS
        </button>
        <span className="sb-lbl">PROGRESS</span>
        <button
          className={`nav-btn ${activeKey === "daily-challenge" ? "active" : ""}`}
          onClick={() => onSelect("daily-challenge")}
        >
          <span className="ni px-ni" style={{display: 'flex', alignItems: 'center'}}><CloudSprite size={1} /></span> DAILY CHALLENGE
        </button>
        <button
          className={`nav-btn ${activeKey === "notes" ? "active" : ""}`}
          onClick={() => onSelect("notes")}
        >
          <span className="ni px-ni" style={{display: 'flex', alignItems: 'center'}}><StarSprite size={2} /></span> MY NOTES
        </button>
        <button
          className={`nav-btn ${activeKey === "certs" ? "active" : ""}`}
          onClick={() => onSelect("certs")}
        >
          <span className="ni px-ni" style={{display: 'flex', alignItems: 'center'}}><SpaceshipSprite size={1} /></span> CERTIFICATES
        </button>
        <button
          className={`nav-btn ${activeKey === "profile" ? "active" : ""}`}
          onClick={() => onSelect("profile")}
        >
          <span className="ni px-ni" style={{display: 'flex', alignItems: 'center'}}><AlienSprite size={1} /></span> PROFILE
        </button>
        <span className="sb-lbl">ACCOUNT</span>
        <button className="nav-btn" onClick={onLogout}>
          <span className="ni px-ni" style={{display: 'flex', alignItems: 'center'}}><CloudSprite size={1} /></span> LOGOUT
        </button>
      </div>
    </nav>
  );
}
