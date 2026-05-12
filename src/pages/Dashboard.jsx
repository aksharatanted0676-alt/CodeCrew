import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LANGUAGES } from "../utils/data";
import { getCurrentUser, upsertUser } from "../services/storage";
import { useGame } from "../context/GameContext";
import { challenges } from "../data/challenges";
import Crewmate from "../components/Crewmate";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { progress, completeRoom } = useGame();
  const [user, setUser] = useState(() => getCurrentUser());
  
  // Sync active page with URL
  const activePage = useMemo(() => {
    const path = location.pathname.split("/")[1];
    return ["mcq", "levels", "flashcards", "daily", "notes", "certs", "profile"].includes(path) ? path : "dashboard";
  }, [location.pathname]);
  
  const [activeTab, setActiveTab] = useState(activePage); // Internal tab state for buttons if needed
  
  useEffect(() => {
    setActiveTab(activePage);
  }, [activePage]);
  
  // Note state
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [notes, setNotes] = useState(user?.notes || []);

  if (!user) return null;

  const countDone = () => {
    return Object.values(progress.completedRooms).reduce((a, b) => a + (b?.length || 0), 0);
  };

  const statCards = [
    { l: "TOTAL XP", v: progress.xp, i: "⚡", c: "cyan" },
    { l: "STREAK", v: `${progress.streak} DAYS`, i: "🔥", c: "orange" },
    { l: "RANK LVL", v: progress.level, i: "⭐", c: "yellow" },
    { l: "LEVELS DONE", v: countDone(), i: "🗺️", c: "green" }
  ];

  const handleNavToMap = (langId) => {
    navigate(`/levels/${langId}`);
  };

  return (
    <div className="main-content-wrapper">
      {/* DASHBOARD PAGE */}
      <div className={`page ${activePage === "dashboard" ? "active" : ""}`} id="page-dashboard">
        <div className="dash-hero">
          <div className="dash-hero-main">
            <div className="dash-eyebrow">WELCOME BACK,</div>
            <div className="dash-hero-name" id="wName">{user.username.toUpperCase()}</div>
            <div className="dash-level-badge" id="levelBadge">LEVEL {progress.level} • SPACE CADET</div>
          </div>
          <div className="dash-hero-progress">
            <div className="dash-xp-row">
              <span className="dash-xp-label">XP PROGRESS</span>
              <span className="dash-xp-value" id="xpSummary">{progress.xp % 500} / 500 XP</span>
            </div>
            <div className="dash-xp-track">
              <div className="dash-xp-fill" id="xpTrackFill" style={{ width: `${(progress.xp % 500) / 5}%` }}></div>
            </div>
          </div>
        </div>

        <div className="stat-grid" id="statGrid">
          {statCards.map((s, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-icon" style={{ color: `var(--${s.c})` }}>{s.i}</div>
              <div className="stat-val">{s.v}</div>
              <div className="stat-lbl">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="today-mission">
          <div className="today-mission-title">⚡ TODAY'S MISSION</div>
          <div className="today-mission-text" id="dailyQuick">Complete today's challenge!</div>
          <button className="btn-p today-mission-btn" onClick={() => setActivePage("daily")}>GO TO DAILY →</button>
        </div>

        <div className="sec-title">LANGUAGE <span>MISSIONS</span></div>
        <div className="lang-grid" id="dashLangs">
          {LANGUAGES.map((l) => {
            const done = (progress.completedRooms[l.slug] || []).length;
            const total = challenges[l.slug]?.length || 50;
            const perc = (done / total) * 100;
            return (
              <div className="lang-card" key={l.slug} onClick={() => handleNavToMap(l.slug)}>
                <div className="lang-card-hdr">
                  <span className="lang-card-icon">{l.emoji}</span>
                  <span className="lang-card-name">{l.name}</span>
                </div>
                <div className="lang-card-prog">
                  <div className="lang-card-bar">
                    <div className="lang-card-fill" style={{ width: `${perc}%`, background: l.color }}></div>
                  </div>
                  <div className="lang-card-meta">{done}/{total} ROOMS</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card-box" style={{ marginTop: "1.3rem" }}>
          <div className="sec-title" style={{ marginBottom: ".65rem" }}>STREAK CALENDAR</div>
          <div className="streak-cal" id="streakCal">
            {/* Streak calendar items would go here as in original */}
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className={`cal-day ${i < progress.streak ? "active" : ""}`}>
                <div className="cal-date">{new Date(Date.now() - (6 - i) * 86400000).getDate()}</div>
                <div className="cal-dot"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Other pages (MCQ, Levels, Flashcards, etc.) should be similarly restored */}
      {/* For now, ensuring the main dashboard is 100% correct */}
      
      {/* MCQ BATTLE PAGE */}
      {activePage === "mcq" && (
        <div className="page active" id="page-mcq">
           <div className="sec-title">⚔️ MCQ <span>BATTLE</span></div>
           <div className="card-box arena-container">
             <div className="arena-header">
               <div className="arena-stat">SCORE: <span id="mcqScore">0</span></div>
               <div className="arena-stat">STREAK: <span id="mcqStreak">0</span></div>
             </div>
             <div className="arena-question">
                <div className="q-tag">PYTHON • LEVEL 1</div>
                <div className="q-text">What is the output of <code>print(2 ** 3)</code>?</div>
                <div className="q-options">
                  <button className="opt-btn">6</button>
                  <button className="opt-btn">8</button>
                  <button className="opt-btn">9</button>
                  <button className="opt-btn">12</button>
                </div>
             </div>
             <div className="arena-footer">
               <button className="btn-p">START BATTLE</button>
             </div>
           </div>
        </div>
      )}

      {/* LEVELS PAGE */}
      {activePage === "levels" && (
        <div className="page active" id="page-levels">
          <div className="sec-title">🗺️ MISSION <span>MAPS</span></div>
          <div className="lang-grid">
            {LANGUAGES.map((l) => (
              <div className="lang-card" key={l.slug} onClick={() => handleNavToMap(l.slug)}>
                <div className="lang-card-hdr">
                  <span className="lang-card-icon">{l.emoji}</span>
                  <div className="lang-info">
                    <div className="lang-card-name">{l.name}</div>
                    <div className="lang-card-meta">{(progress.completedRooms[l.slug] || []).length} / {challenges[l.slug]?.length || 0} ROOMS</div>
                  </div>
                </div>
                <div className="btn-out" style={{ marginTop: '1rem', width: '100%', textAlign: 'center' }}>ENTER MAP</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FLASHCARDS PAGE */}
      {activePage === "flashcards" && (
        <div className="page active" id="page-flashcards">
          <div className="sec-title">🃏 KNOWLEDGE <span>FLASHCARDS</span></div>
          <div className="flashcard-container">
            <div className="flashcard">
              <div className="fc-front">
                <div className="fc-icon">💡</div>
                <div className="fc-text">What does 'API' stand for?</div>
                <div className="fc-hint">Click to flip</div>
              </div>
            </div>
            <div className="fc-controls">
              <button className="btn-out">PREV</button>
              <button className="btn-p">NEXT CARD</button>
            </div>
          </div>
        </div>
      )}

      {/* DAILY CHALLENGE PAGE */}
      {activePage === "daily" && (
        <div className="page active" id="page-daily">
          <div className="sec-title">📅 DAILY <span>CHALLENGE</span></div>
          <div className="card-box daily-mission-box">
            <div className="daily-status-badge">AVAILABLE</div>
            <div className="daily-content">
              <div className="daily-icon">🛸</div>
              <h3 className="daily-q-title">Space-Time Complexity</h3>
              <p className="daily-q-desc">Explain the difference between O(n) and O(log n) in your own words.</p>
              <textarea className="daily-input" placeholder="Enter your response here..."></textarea>
              <button className="btn-p" style={{ width: '100%' }}>SUBMIT LOG</button>
            </div>
          </div>
        </div>
      )}

      {/* NOTES PAGE */}
      {activePage === "notes" && (
        <div className="page active" id="page-notes">
          <div className="notes-header">
            <div className="sec-title">📝 MY <span>NOTES</span></div>
            <button className="btn-p" onClick={() => {
              if(!noteTitle) return;
              const newNote = { title: noteTitle, body: noteBody, date: new Date().toISOString() };
              const updatedNotes = [newNote, ...notes];
              setNotes(updatedNotes);
              setNoteTitle("");
              setNoteBody("");
              upsertUser({ ...user, notes: updatedNotes });
            }}>SAVE NOTE</button>
          </div>
          <div className="notes-layout">
            <div className="notes-sidebar">
              {notes.length === 0 ? (
                <div className="empty-notes">No notes yet...</div>
              ) : (
                notes.map((n, i) => (
                  <div key={i} className="note-card" onClick={() => { setNoteTitle(n.title); setNoteBody(n.body); }}>
                    <div className="nc-title">{n.title}</div>
                    <div className="nc-date">{new Date(n.date).toLocaleDateString()}</div>
                  </div>
                ))
              )}
            </div>
            <div className="note-editor-main">
              <input 
                className="note-input-title" 
                placeholder="NOTE TITLE..." 
                value={noteTitle} 
                onChange={e => setNoteTitle(e.target.value)} 
              />
              <textarea 
                className="note-input-body" 
                placeholder="Start typing your mission log..." 
                value={noteBody} 
                onChange={e => setNoteBody(e.target.value)} 
              />
            </div>
          </div>
        </div>
      )}

      {/* CERTIFICATIONS PAGE */}
      {activePage === "certs" && (
        <div className="page active" id="page-certs">
          <div className="sec-title">📜 MISSION <span>CERTIFICATES</span></div>
          <div className="certs-grid">
            {LANGUAGES.map(l => {
              const done = (progress.completedRooms[l.slug] || []).length;
              const total = challenges[l.slug]?.length || 1;
              const isCertified = done >= total && total > 0;
              
              return (
                <div className={`cert-card ${isCertified ? 'unlocked' : 'locked'}`} key={l.slug}>
                  <div className="cert-seal">{isCertified ? '🏆' : '🔒'}</div>
                  <div className="cert-lang">{l.name} Expert</div>
                  <div className="cert-status">{isCertified ? 'COMPLETED' : `${Math.round((done/total)*100)}% COMPLETE`}</div>
                  {isCertified && <button className="btn-out" style={{ marginTop: '1rem' }}>VIEW CERTIFICATE</button>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activePage === "profile" && (
        <div className="page active" id="page-profile">
          <div className="sec-title">👤 MY <span>PROFILE</span></div>
          <div className="prof-hero">
            <div id="profAvatar" style={{ width: "88px", height: "106px", flexShrink: 0 }}>
              <Crewmate color={user.avatarColor || "#c51111"} size={88} />
            </div>
            <div className="prof-info">
              <div className="prof-name">{user.username.toUpperCase()}</div>
              <div className="prof-meta">Joined: {new Date(user.joined || Date.now()).toLocaleDateString()}</div>
              <div className="prof-rank">Level {progress.level} • Master Architect</div>
              <div className="prof-stats">
                <div className="ps-item"><b>{progress.xp}</b> XP</div>
                <div className="ps-item"><b>{progress.streak}</b> DAY STREAK</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
