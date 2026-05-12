import React, { useEffect, useRef, useState } from "react";
import { SHIP_ROOMS, CORRIDORS, SHIP_BASE_W, SHIP_BASE_H } from "../../data/shipMap";
import { useGame } from "../../context/GameContext";
import { getCurrentUser } from "../../services/storage";
import ChallengeModal from "./ChallengeModal";
import Crewmate from "../Crewmate";

export default function ShipMap({ language, challenges }) {
  const { progress } = useGame();
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [scale, setScale] = useState(1);
  const [user] = useState(() => getCurrentUser());
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  const unlockedIds = progress.unlockedRooms[language] || [];
  const completedIds = progress.completedRooms[language] || [];

  const getChallengeForRoom = (roomId) => {
    if (!challenges || !Array.isArray(challenges)) return null;
    return challenges.find((c) => c.room.toLowerCase() === roomId.toLowerCase() || c.id.toLowerCase().includes(roomId.toLowerCase()));
  };

  const getCurrentRoom = () => {
    for (const room of SHIP_ROOMS) {
      const ch = getChallengeForRoom(room.id);
      if (ch && unlockedIds.includes(ch.id) && !completedIds.includes(ch.id)) return room.id;
    }
    return null;
  };
  const currentRoomId = getCurrentRoom();

  useEffect(() => {
    const fitMap = () => {
      if (wrapRef.current) {
        const w = wrapRef.current.clientWidth;
        setScale(Math.min(1.4, Math.max(0.5, w / SHIP_BASE_W)));
      }
    };
    fitMap();
    window.addEventListener("resize", fitMap);
    return () => window.removeEventListener("resize", fitMap);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = SHIP_BASE_W;
    canvas.height = SHIP_BASE_H;

    // Canvas intentionally left transparent so CSS retro background shines through.
    // The previous purple gradients and clouds have been removed.
  }, []);

  const getCompletedForRoom = (roomId) => {
    return (progress.completedRooms[language] || []).filter(id => {
      const c = challenges.find(ch => ch.id === id);
      return c && (c.room.toLowerCase() === roomId.toLowerCase());
    }).length;
  };
  const getTotalForRoom = (roomId) => challenges.filter(c => c.room.toLowerCase() === roomId.toLowerCase()).length;

  return (
    <div
      id="shipMapWrap"
      ref={wrapRef}
      style={{
        position: "relative",
        width: "100%",
        height: `${SHIP_BASE_H * scale}px`,
        overflow: "hidden",
        borderRadius: "0px",
        background: "transparent"
      }}
    >
      <div
        id="shipMap"
        style={{
          position: "absolute", left: "50%", top: 0,
          width: `${SHIP_BASE_W}px`, height: `${SHIP_BASE_H}px`,
          overflow: "hidden",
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
            const chA = getChallengeForRoom(rA.id);
            const chB = getChallengeForRoom(rB.id);
            const bothUnlocked = chA && chB && unlockedIds.includes(chA.id) && unlockedIds.includes(chB.id);
            const lineColor = bothUnlocked ? "var(--text-main)" : "var(--text-muted)";

            return (
              <React.Fragment key={idx}>
                <line x1={ax} y1={ay} x2={bx} y2={by} stroke={lineColor} strokeWidth="3" strokeDasharray="8,6" />
                <circle cx={(ax+bx)/2} cy={(ay+by)/2} r="7" fill="var(--panel-bg)" stroke={lineColor} strokeWidth="2" />
                <text x={(ax+bx)/2} y={(ay+by)/2+1} fill={lineColor} fontSize="7" textAnchor="middle" dominantBaseline="middle">⚡</text>
              </React.Fragment>
            );
          })}
        </svg>

        <div id="shipRooms" style={{ position: "absolute", inset: 0, zIndex: 2 }}>
          {SHIP_ROOMS.map((room) => {
            const challenge = getChallengeForRoom(room.id);
            const isUnlocked = challenge ? unlockedIds.includes(challenge.id) : false;
            const isCompleted = challenge ? completedIds.includes(challenge.id) : false;
            const isCurrent = room.id === currentRoomId;
            const doneCount = getCompletedForRoom(room.id);
            const totalRoom = getTotalForRoom(room.id) || 5;

            return (
              <div
                key={room.id}
                className={`px-ship-room ${isUnlocked ? "unlocked" : "locked"} ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""}`}
                style={{
                  position: "absolute", left: room.x, top: room.y,
                  width: room.w, height: room.h,
                  zIndex: isCurrent ? 10 : isUnlocked ? 5 : 3
                }}
                onClick={() => isUnlocked && setSelectedChallenge(challenge)}
              >
                <div className="px-room-box">
                  {isUnlocked ? (
                    <>
                      {isCompleted && <div className="px-room-check">✓</div>}
                      <div className="px-room-name">{room.name}</div>
                      <div className="px-room-stats">{doneCount} / {totalRoom} DONE</div>
                      <div className="px-room-dots">
                        {Array.from({ length: Math.min(totalRoom, 5) }).map((_, i) => (
                          <div key={i} className={`px-rdot ${i < doneCount ? 'filled' : ''}`}></div>
                        ))}
                      </div>
                      {isCurrent && (
                        <div style={{ position: "absolute", bottom: "-14px", left: "-14px" }}>
                          <Crewmate color={user?.avatarColor || "#c51111"} size={36} />
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="px-room-lock">LOCKED</div>
                      <div className="px-room-name locked">{room.name}</div>
                      <div className="px-room-stats locked">LOCKED</div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedChallenge && (
        <ChallengeModal challenge={selectedChallenge} language={language} onClose={() => setSelectedChallenge(null)} />
      )}
    </div>
  );
}
