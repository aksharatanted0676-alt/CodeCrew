import React, { useMemo, useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LANGUAGES } from "../utils/data";
import { getCurrentUser, upsertUser } from "../services/storage";
import { useGame } from "../context/GameContext";
import { challenges } from "../data/challenges";
import { mcqData, flashcardData } from "../data/mcqData";
import Crewmate from "../components/Crewmate";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { progress, completeRoom, addXP } = useGame();
  const [user, setUser] = useState(() => getCurrentUser());
  
  // Sync active page with URL
  const activePage = useMemo(() => {
    const path = location.pathname.split("/")[1];
    return ["mcq", "levels", "flashcards", "daily", "notes", "certs", "profile"].includes(path) ? path : "dashboard";
  }, [location.pathname]);
  
  const [activeTab, setActiveTab] = useState(activePage);
  
  useEffect(() => {
    setActiveTab(activePage);
  }, [activePage]);
  
  // MCQ BATTLE STATE
  const [mcqState, setMcqState] = useState("config"); // "config" | "running" | "results"
  const [mcqConfig, setMcqConfig] = useState({ lang: "python", diff: "easy", count: 5 });
  const [currentMCQIndex, setCurrentMCQIndex] = useState(0);
  const [mcqScore, setMcqScore] = useState(0);
  const [mcqStreak, setMcqStreak] = useState(0);
  const [mcqQuestions, setMcqQuestions] = useState([]);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // FLASHCARDS STATE
  const [fcLang, setFcLang] = useState("python");
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  // DAILY STATE
  const [dailyMCQ, setDailyMCQ] = useState(null);
  const [dailyAnswered, setDailyAnswered] = useState(false);

  // NOTE STATE
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [notes, setNotes] = useState(user?.notes || []);

  // Audio refs
  const correctSound = useRef(new Audio("https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3"));
  const wrongSound = useRef(new Audio("https://assets.mixkit.co/active_storage/sfx/2017/2017-preview.mp3"));

  useEffect(() => {
    // Pick a random MCQ for daily
    if (!dailyMCQ) {
      const langs = Object.keys(mcqData);
      const randLang = langs[Math.floor(Math.random() * langs.length)];
      const randDiff = ["easy", "medium"][Math.floor(Math.random() * 2)];
      const qs = mcqData[randLang][randDiff];
      setDailyMCQ(qs[Math.floor(Math.random() * qs.length)]);
    }
  }, []);

  if (!user) return null;

  const playSound = (type) => {
    if (type === "correct") {
      correctSound.current.currentTime = 0;
      correctSound.current.play();
    } else {
      wrongSound.current.currentTime = 0;
      wrongSound.current.play();
    }
  };

  const startBattle = () => {
    const available = mcqData[mcqConfig.lang]?.[mcqConfig.diff] || [];
    const shuffled = [...available].sort(() => 0.5 - Math.random()).slice(0, mcqConfig.count);
    setMcqQuestions(shuffled);
    setCurrentMCQIndex(0);
    setMcqScore(0);
    setMcqStreak(0);
    setMcqState("running");
    setIsAnswered(false);
    setSelectedOpt(null);
  };

  const handleMcqAnswer = (opt) => {
    if (isAnswered) return;
    setSelectedOpt(opt);
    setIsAnswered(true);
    const correct = opt === mcqQuestions[currentMCQIndex].a;
    if (correct) {
      setMcqScore(prev => prev + 1);
      setMcqStreak(prev => prev + 1);
      playSound("correct");
    } else {
      setMcqStreak(0);
      playSound("wrong");
    }
  };

  const nextMCQ = () => {
    if (currentMCQIndex + 1 < mcqQuestions.length) {
      setCurrentMCQIndex(prev => prev + 1);
      setIsAnswered(false);
      setSelectedOpt(null);
    } else {
      setMcqState("results");
      const xpEarned = mcqScore * (mcqConfig.diff === "hard" ? 20 : mcqConfig.diff === "medium" ? 15 : 10);
      addXP(xpEarned);
    }
  };

  const handleNavToMap = (langId) => {
    navigate(`/levels/${langId}`);
  };

  const countDone = () => {
    return Object.values(progress.completedRooms).reduce((a, b) => a + (b?.length || 0), 0);
  };

  const statCards = [
    { l: "TOTAL XP", v: progress.xp, i: "⚡", c: "cyan" },
    { l: "STREAK", v: `${progress.streak} DAYS`, i: "🔥", c: "orange" },
    { l: "RANK LVL", v: progress.level, i: "⭐", c: "yellow" },
    { l: "LEVELS DONE", v: countDone(), i: "🗺️", c: "green" }
  ];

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
          <button className="btn-p today-mission-btn" onClick={() => navigate("/daily")}>GO TO DAILY →</button>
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
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className={`cal-day ${i < progress.streak ? "active" : ""}`}>
                <div className="cal-date">{new Date(Date.now() - (6 - i) * 86400000).getDate()}</div>
                <div className="cal-dot"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MCQ BATTLE PAGE */}
      {activePage === "mcq" && (
        <div className="page active" id="page-mcq">
           <div className="sec-title">⚔️ MCQ <span>BATTLE</span></div>
           
           {mcqState === "config" && (
             <div className="mcq-battle-layout">
               <div className="mcq-config-main">
                 <div className="card-box cfg-panel">
                   <div className="cfg-group">
                     <label className="cfg-label">LANGUAGE</label>
                     <select 
                       className="sel" 
                       value={mcqConfig.lang} 
                       onChange={e => setMcqConfig({...mcqConfig, lang: e.target.value})}
                     >
                       {LANGUAGES.map(l => <option key={l.slug} value={l.slug}>{l.emoji} {l.name}</option>)}
                     </select>
                   </div>
                   <div className="cfg-group">
                     <label className="cfg-label">DIFFICULTY</label>
                     <select 
                       className="sel" 
                       value={mcqConfig.diff} 
                       onChange={e => setMcqConfig({...mcqConfig, diff: e.target.value})}
                     >
                       <option value="easy">🟢 Easy</option>
                       <option value="medium">🟡 Medium</option>
                       <option value="hard">🔴 Hard</option>
                     </select>
                   </div>
                   <div className="cfg-group">
                     <label className="cfg-label">NUMBER OF QUESTIONS</label>
                     <div className="num-row">
                       {[5, 10, 15, 20, 40].map(n => (
                         <button 
                           key={n} 
                           className={`num-chip ${mcqConfig.count === n ? 'active' : ''}`}
                           onClick={() => setMcqConfig({...mcqConfig, count: n})}
                         >
                           {n}
                         </button>
                       ))}
                     </div>
                   </div>
                   <button className="btn-p" style={{ width: '100%', marginTop: '1rem' }} onClick={startBattle}>
                     ▶ START BATTLE
                   </button>
                 </div>

                 <div className="card-box mission-tips">
                   <div className="mcq-side-title">MISSION TIPS</div>
                   <ul className="mcq-tip-list">
                     <li>Speed matters – harder questions have shorter timers.</li>
                     <li>Mixed mode is best for XP farming and real interview variety.</li>
                     <li>Read first, then answer – avoid losing points to rushed clicks.</li>
                   </ul>
                 </div>

                 <div className="battle-snapshot">
                   <div className="snap-card">
                     <div className="snap-val">{progress.xp}</div>
                     <div className="snap-lbl">TOTAL XP</div>
                   </div>
                   <div className="snap-card">
                     <div className="snap-val">{mcqStreak}</div>
                     <div className="snap-lbl">STREAK</div>
                   </div>
                   <div className="snap-card">
                     <div className="snap-val">{progress.level}</div>
                     <div className="snap-lbl">RANK LVL</div>
                   </div>
                 </div>
               </div>

               <div className="mcq-side">
                 <div className="card-box briefing-card">
                   <div className="mcq-side-title">BATTLE BRIEFING</div>
                   <div className="brief-row">
                     <span>LANGUAGE</span>
                     <span>{LANGUAGES.find(l => l.slug === mcqConfig.lang)?.emoji} {mcqConfig.lang.toUpperCase()}</span>
                   </div>
                   <div className="brief-row">
                     <span>DIFFICULTY</span>
                     <span className={`diff-${mcqConfig.diff}`}>{mcqConfig.diff.toUpperCase()}</span>
                   </div>
                   <div className="brief-row">
                     <span>QUESTIONS</span>
                     <span>🚀 {mcqConfig.count}</span>
                   </div>
                   <div className="brief-row">
                     <span>XP REWARD</span>
                     <span>UP TO {mcqConfig.count * (mcqConfig.diff === "hard" ? 20 : 10)} XP</span>
                   </div>
                 </div>
                 <div className="card-box best-run">
                   <div className="mcq-side-title">BEST RUN</div>
                   <div className="empty-run">No runs yet. Start your first battle.</div>
                 </div>
               </div>
             </div>
           )}

           {mcqState === "running" && (
             <div className="mcq-arena">
               <div className="arena-header">
                 <div className="arena-stat">SCORE: {mcqScore}</div>
                 <div className="arena-stat">QUESTION {currentMCQIndex + 1}/{mcqQuestions.length}</div>
                 <div className="arena-stat">STREAK: 🔥 {mcqStreak}</div>
               </div>
               <div className="arena-body">
                 <div className="q-tag">{mcqConfig.lang.toUpperCase()} • {mcqConfig.diff.toUpperCase()}</div>
                 <div className="q-text">{mcqQuestions[currentMCQIndex].q}</div>
                 <div className="q-options">
                   {mcqQuestions[currentMCQIndex].o.map((opt, i) => (
                     <button 
                       key={i} 
                       className={`opt-btn ${selectedOpt === opt ? (opt === mcqQuestions[currentMCQIndex].a ? 'correct' : 'wrong') : ''} ${isAnswered && opt === mcqQuestions[currentMCQIndex].a ? 'correct' : ''}`}
                       onClick={() => handleMcqAnswer(opt)}
                       disabled={isAnswered}
                     >
                       {opt}
                     </button>
                   ))}
                 </div>
                 {isAnswered && (
                   <div className="explanation-box">
                     <p>{mcqQuestions[currentMCQIndex].e}</p>
                     <button className="btn-p" onClick={nextMCQ}>
                       {currentMCQIndex + 1 === mcqQuestions.length ? 'FINISH' : 'NEXT QUESTION →'}
                     </button>
                   </div>
                 )}
               </div>
             </div>
           )}

           {mcqState === "results" && (
             <div className="mcq-results">
               <div className="res-score">{Math.round((mcqScore/mcqQuestions.length)*100)}%</div>
               <div className="res-msg">BATTLE COMPLETE</div>
               <div className="res-xp">⚡ +{mcqScore * (mcqConfig.diff === "hard" ? 20 : 10)} XP EARNED</div>
               <button className="btn-p" onClick={() => setMcqState("config")}>BACK TO CONFIG</button>
             </div>
           )}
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
          
          <div className="fc-header">
            <select 
              className="sel fc-lang-sel" 
              value={fcLang} 
              onChange={e => { setFcLang(e.target.value); setFcIndex(0); setFcFlipped(false); }}
            >
              {LANGUAGES.map(l => <option key={l.slug} value={l.slug}>{l.emoji} {l.name}</option>)}
            </select>
          </div>

          <div className="flashcard-container">
            <div className={`flashcard ${fcFlipped ? 'flipped' : ''}`} onClick={() => setFcFlipped(!fcFlipped)}>
              <div className="fc-front">
                <div className="fc-icon">💡</div>
                <div className="fc-text">{flashcardData[fcLang][fcIndex].q}</div>
                <div className="fc-hint">Click to flip for answer</div>
              </div>
              <div className="fc-back">
                <div className="fc-icon">✅</div>
                <div className="fc-text">{flashcardData[fcLang][fcIndex].a}</div>
                <div className="fc-hint">Click to see question</div>
              </div>
            </div>
            <div className="fc-controls">
              <button 
                className="btn-out" 
                onClick={() => { setFcIndex(prev => Math.max(0, prev - 1)); setFcFlipped(false); }}
                disabled={fcIndex === 0}
              >
                PREV
              </button>
              <span className="fc-counter">{fcIndex + 1} / {flashcardData[fcLang].length}</span>
              <button 
                className="btn-p" 
                onClick={() => { setFcIndex(prev => (prev + 1) % flashcardData[fcLang].length); setFcFlipped(false); }}
              >
                NEXT CARD
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DAILY CHALLENGE PAGE */}
      {activePage === "daily" && (
        <div className="page active" id="page-daily">
          <div className="sec-title">📅 DAILY <span>CHALLENGE</span></div>
          
          <div className="daily-streak-header">
             <div className="streak-big">
                <span className="s-icon">🔥</span>
                <span className="s-num">{progress.streak}</span>
                <span className="s-label">DAY STREAK</span>
             </div>
          </div>

          <div className="card-box daily-mission-box">
            <div className="daily-status-badge">{dailyAnswered ? "COMPLETED" : "AVAILABLE"}</div>
            {dailyMCQ && (
              <div className="daily-content">
                <div className="daily-icon">🛸</div>
                <h3 className="daily-q-title">MISSION OF THE DAY</h3>
                <p className="daily-q-desc">{dailyMCQ.q}</p>
                <div className="q-options" style={{ marginTop: '1.5rem' }}>
                   {dailyMCQ.o.map((opt, i) => (
                     <button 
                       key={i} 
                       className={`opt-btn ${dailyAnswered ? (opt === dailyMCQ.a ? 'correct' : '') : ''}`}
                       onClick={() => {
                         if (dailyAnswered) return;
                         setDailyAnswered(true);
                         if (opt === dailyMCQ.a) {
                           playSound("correct");
                           addXP(50);
                         } else {
                           playSound("wrong");
                         }
                       }}
                       disabled={dailyAnswered}
                     >
                       {opt}
                     </button>
                   ))}
                </div>
                {dailyAnswered && (
                  <div className="daily-footer" style={{ marginTop: '2rem' }}>
                    <p style={{ color: 'var(--green)', fontFamily: 'Share Tech Mono' }}>XP Earned: +50! See you tomorrow, Cadet.</p>
                  </div>
                )}
              </div>
            )}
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
