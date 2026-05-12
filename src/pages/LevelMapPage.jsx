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
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: ".8rem",
          marginBottom: "1rem",
        }}
      >
        <div className="sec-title" style={{ marginBottom: 0 }}>
          🗺️ {currentLang?.name?.toUpperCase() || "LEVEL"} <span>MAP</span>
        </div>
        <div style={{ display: "flex", gap: ".8rem", alignItems: "center" }}>
          <select
            className="sel"
            id="lvlLang"
            value={language}
            onChange={(e) => navigate(`/levels/${e.target.value}`)}
            style={{ width: "160px" }}
          >
            {LANGUAGES.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.name}
              </option>
            ))}
          </select>
          <div id="lvlProg" style={{ fontFamily: "'Share Tech Mono'", fontSize: ".82rem", color: "var(--grey)" }}>
            {completedCount} / {totalCount} ROOMS SECURED
          </div>
        </div>
      </div>

      <ShipMap language={language} challenges={langChallenges} />
    </div>
  );
}
