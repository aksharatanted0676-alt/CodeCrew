import React, { useEffect, useRef, useState } from "react";
import { SHIP_ROOMS, CORRIDORS, SHIP_BASE_W, SHIP_BASE_H } from "../../data/shipMap";
import { useGame } from "../../context/GameContext";
import ChallengeModal from "./ChallengeModal";

export default function ShipMap({ language, challenges }) {
  const { progress } = useGame();
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [scale, setScale] = useState(1);
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  const unlockedIds = progress.unlockedRooms[language] || [];
  const completedIds = progress.completedRooms[language] || [];

  const getChallengeForRoom = (roomId) => {
    if (!challenges || !Array.isArray(challenges)) return null;
    return challenges.find((c) => c.room.toLowerCase() === roomId.toLowerCase() || c.id.toLowerCase().includes(roomId.toLowerCase()));
  };

  useEffect(() => {
    const fitMap = () => {
      if (wrapRef.current) {
        const w = wrapRef.current.clientWidth;
        const s = Math.min(1.4, Math.max(0.5, w / SHIP_BASE_W));
        setScale(s);
      }
    };
    fitMap();
    window.addEventListener("resize", fitMap);
    return () => window.removeEventListener("resize", fitMap);
  }, []);

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      canvas.width = SHIP_BASE_W;
      canvas.height = SHIP_BASE_H;

      ctx.fillStyle = "#04080f";
      ctx.fillRect(0, 0, SHIP_BASE_W, SHIP_BASE_H);

      // Stars
      for (let i = 0; i < 200; i++) {
        const x = Math.random() * SHIP_BASE_W;
        const y = Math.random() * SHIP_BASE_H;
        const r = Math.random() * 1.5;
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, []);

  return (
    <div
      id="shipMapWrap"
      ref={wrapRef}
      style={{
        position: "relative",
        width: "100%",
        height: `${SHIP_BASE_H * scale}px`,
        overflow: "hidden",
        borderRadius: "14px",
        border: "1px solid var(--border)",
      }}
    >
      <div
        id="shipMap"
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          width: `${SHIP_BASE_W}px`,
          height: `${SHIP_BASE_H}px`,
          background: "#04080f",
          overflow: "hidden",
          borderRadius: "14px",
          transform: `scale(${scale}) translateX(-50%)`,
          transformOrigin: "top left",
        }}
      >
        <canvas id="starCanvas" ref={canvasRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }} />
        
        <svg id="shipSVG" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1, pointerEvents: "none" }} viewBox={`0 0 ${SHIP_BASE_W} ${SHIP_BASE_H}`}>
          {CORRIDORS.map(([a, b], idx) => {
            const rA = SHIP_ROOMS.find((r) => r.id === a);
            const rB = SHIP_ROOMS.find((r) => r.id === b);
            if (!rA || !rB) return null;
            const ax = rA.x + rA.w / 2, ay = rA.y + rA.h / 2;
            const bx = rB.x + rB.w / 2, by = rB.y + rB.h / 2;
            return (
              <React.Fragment key={idx}>
                <line x1={ax} y1={ay} x2={bx} y2={by} stroke="rgba(0,180,216,0.1)" strokeWidth="12" strokeLinecap="round" />
                <line x1={ax} y1={ay} x2={bx} y2={by} stroke="rgba(0,180,216,0.4)" strokeWidth="2" strokeDasharray="5,5" />
              </React.Fragment>
            );
          })}
        </svg>

        <div id="shipRooms" style={{ position: "absolute", inset: 0, zIndex: 2 }}>
          {SHIP_ROOMS.map((room) => {
            const challenge = getChallengeForRoom(room.id);
            const isUnlocked = challenge ? unlockedIds.includes(challenge.id) : false;
            const isCompleted = challenge ? completedIds.includes(challenge.id) : false;

            return (
              <div
                key={room.id}
                className={`ship-room ${isUnlocked ? "unlocked" : "locked"} ${isCompleted ? "completed" : ""}`}
                style={{
                  position: "absolute",
                  left: room.x,
                  top: room.y,
                  width: room.w,
                  height: room.h,
                  background: isCompleted ? "rgba(25, 172, 69, 0.15)" : (isUnlocked ? `${room.color}15` : "rgba(255,255,255,0.02)"),
                  border: `1px solid ${isCompleted ? "#19ac45" : (isUnlocked ? room.color : "rgba(255,255,255,0.1)")}`,
                  borderRadius: "10px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: isUnlocked ? "pointer" : "not-allowed",
                  zIndex: isUnlocked ? 5 : 3
                }}
                onClick={() => isUnlocked && setSelectedChallenge(challenge)}
              >
                <div style={{ 
                  fontFamily: '"Press Start 2P"', 
                  fontSize: "0.45rem", 
                  color: isUnlocked ? (isCompleted ? "#19ac45" : room.color) : "#444",
                  textAlign: "center"
                }}>
                  {room.name}
                </div>
                {isCompleted && <div style={{ marginTop: '4px', fontSize: '0.6rem', color: '#19ac45' }}>✓</div>}
                {!isUnlocked && <div style={{ marginTop: '4px', fontSize: '0.6rem', opacity: 0.3 }}>🔒</div>}
              </div>
            );
          })}
        </div>
      </div>

      {selectedChallenge && (
        <ChallengeModal
          challenge={selectedChallenge}
          language={language}
          onClose={() => setSelectedChallenge(null)}
        />
      )}
    </div>
  );
}
