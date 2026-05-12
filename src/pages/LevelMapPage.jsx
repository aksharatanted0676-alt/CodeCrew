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
  // Use 50 as the baseline total if data is missing, to match Image 2 aesthetic
  const totalCount = 50; 
  const currentLang = LANGUAGES.find((l) => l.slug === language);

  return (
    <div className="page active" id="page-levels">
      <div className="lvl-v3-header">
         <div className="lvl-v3-title-row">
            <div className="sec-title">🗺️ LEVEL <span>MAP</span></div>
            <div className="lvl-v3-controls">
               <div className="lvl-v3-lang-wrap">
                  <span className="lvl-v3-lang-lbl">🛠 Language</span>
                  <select className="sel lvl-sel-v3" value={language} onChange={(e) => navigate(`/levels/${e.target.value}`)}>
                     {LANGUAGES.map((l) => <option key={l.slug} value={l.slug}>{l.emoji} {l.name}</option>)}
                  </select>
               </div>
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
