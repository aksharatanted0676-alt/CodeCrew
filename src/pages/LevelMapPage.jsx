import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import ShipMap from "../components/map/ShipMap";
import { challenges } from "../data/challenges";
import { useGame } from "../context/GameContext";
import { LANGUAGES } from "../utils/data";

export default function LevelMapPage() {
  const { language } = useParams();
  const navigate = useNavigate();
  const { progress } = useGame();

  const langChallenges = challenges[language] || [];
  const completedCount = progress.completedRooms[language]?.length || 0;
  const totalCount = langChallenges.length;
  const currentLang = LANGUAGES.find((l) => l.slug === language);

  return (
    <div className="page active" id="page-levels">
      <div className="lvl-v3-header">
         <div className="lvl-v3-title-row">
            <div className="sec-title">🗺️ LEVEL <span>MAP</span></div>
            <div className="lvl-v3-controls">
               <select className="sel lvl-sel" value={language} onChange={(e) => navigate(`/levels/${e.target.value}`)}>
                  {LANGUAGES.map((l) => <option key={l.slug} value={l.slug}>{l.emoji} {l.name}</option>)}
               </select>
               <div className="lvl-v3-pg-stats">{completedCount} / {totalCount} done</div>
            </div>
         </div>
         
         <div className="lvl-v3-legend">
            <div className="leg-item"><span className="dot open">●</span> Open</div>
            <div className="leg-item"><span className="dot done">●</span> Completed</div>
            <div className="leg-item"><span className="dot locked">●</span> Locked</div>
            <div className="leg-hint">⚡ Click a room to enter!</div>
         </div>
      </div>

      <ShipMap language={language} challenges={langChallenges} />
    </div>
  );
}
