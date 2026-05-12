import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ShipMap from "../components/map/ShipMap";
import { challenges } from "../data/challenges";
import { useGame } from "../context/GameContext";
import { LANGUAGES } from "../utils/data";
import { HeartSprite } from "../components/PixelSprites";
import "../styles/pixelmap.css";

export default function LevelMapPage() {
  const { language } = useParams();
  const navigate = useNavigate();
  const { progress } = useGame();

  const langChallenges = challenges[language] || [];
  const completedCount = progress.completedRooms[language]?.length || 0;
  const totalCount = langChallenges.length || 50;
  const currentLang = LANGUAGES.find((l) => l.slug === language);
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const lives = 5;

  return (
    <div className="page active pixelmap-page" id="page-levels">
      {/* Floating pixel decorations (handled by CSS now) */}

      {/* Hero Banner */}
      <div className="px-hero-banner">
        <button className="px-back-btn" onClick={() => navigate("/dashboard")}>◀ BACK</button>
        
        <div className="px-hero-center">
          <div className="px-title-emoji"><span className="px-lang-icon">{currentLang?.name?.substring(0,2).toUpperCase() || 'LV'}</span></div>
          <h1 className="px-title">
            {currentLang?.name?.toUpperCase() || 'LEVEL'} <span className="px-title-accent">MAP</span>
          </h1>
          <div className="px-hearts">
            {Array.from({ length: lives }).map((_, i) => (
              <HeartSprite key={i} size={2} />
            ))}
          </div>
        </div>

        <select className="px-lang-sel" value={language} onChange={(e) => navigate(`/levels/${e.target.value}`)}>
          {LANGUAGES.map((l) => <option key={l.slug} value={l.slug}>{l.name}</option>)}
        </select>
      </div>

      {/* Stats Bar */}
      <div className="px-stats-bar">
        <div className="px-stat-chip">
          <span className="px-stat-icon">MAP</span>
          <span className="px-stat-text">{completedCount}/{totalCount}</span>
          <span className="px-stat-label">CLEARED</span>
        </div>
        <div className="px-stat-chip">
          <span className="px-stat-icon">XP</span>
          <span className="px-stat-text">{progress.xp}</span>
          <span className="px-stat-label">XP</span>
        </div>
        <div className="px-stat-chip">
          <span className="px-stat-icon">LVL</span>
          <span className="px-stat-text">LV.{progress.level}</span>
          <span className="px-stat-label">RANK</span>
        </div>
        <div className="px-stat-chip progress-chip">
          <div className="px-progress-outer">
            <div className="px-progress-inner" style={{ width: `${percent}%` }}></div>
          </div>
          <span className="px-stat-label">{percent}% COMPLETE</span>
        </div>
      </div>

      {/* Legend */}
      <div className="px-legend-bar">
        <div className="px-leg"><span className="px-leg-dot px-open"></span> OPEN</div>
        <div className="px-leg"><span className="px-leg-dot px-done"></span> CLEARED</div>
        <div className="px-leg"><span className="px-leg-dot px-locked"></span> LOCKED</div>
        <div className="px-leg-tip">Click a room to start the mission!</div>
      </div>

      <ShipMap language={language} challenges={langChallenges} />
    </div>
  );
}
