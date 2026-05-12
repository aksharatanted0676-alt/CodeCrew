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
  const { progress, addXP } = useGame();
  const [user, setUser] = useState(() => getCurrentUser());
  
  const activePage = useMemo(() => {
    const validPages = ["mcq", "levels", "flashcards", "daily", "notes", "certs", "profile"];
    const path = location.pathname.split("/")[1];
    if (validPages.includes(path)) return path;
    if (path === "dashboard") return "dashboard";
    return "dashboard";
  }, [location.pathname]);
  
  // MCQ BATTLE STATE
  const [mcqState, setMcqState] = useState("config"); 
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
  const [timeLeft, setTimeLeft] = useState("05:01:28");

  // NOTE STATE
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [notes, setNotes] = useState(user?.notes || []);
  const [editingNoteIndex, setEditingNoteIndex] = useState(null);

  // Audio refs
  const correctSound = useRef(new Audio("https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3"));
  const wrongSound = useRef(new Audio("https://assets.mixkit.co/active_storage/sfx/2017/2017-preview.mp3"));

  useEffect(() => {
    if (!dailyMCQ) {
      const langs = Object.keys(mcqData);
      const randLang = langs[Math.floor(Math.random() * langs.length)];
      const randDiff = ["easy", "medium"][Math.floor(Math.random() * 2)];
      const qs = mcqData[randLang]?.[randDiff] || mcqData.python.easy;
      setDailyMCQ(qs[Math.floor(Math.random() * qs.length)]);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = 23 - now.getHours();
      const mins = 59 - now.getMinutes();
      const secs = 59 - now.getSeconds();
      setTimeLeft(`${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!user) return null;

  const playSound = (type) => {
    try {
      if (type === "correct") {
        correctSound.current.currentTime = 0;
        correctSound.current.play();
      } else {
        wrongSound.current.currentTime = 0;
        wrongSound.current.play();
      }
    } catch(e) { console.log("Audio play blocked"); }
  };

  const startBattle = () => {
    const langKey = mcqConfig.lang;
    const diffKey = mcqConfig.diff;
    const available = mcqData[langKey]?.[diffKey] || [];
    if (available.length === 0) {
      alert(`No ${diffKey} questions available for ${langKey} yet!`);
      return;
    }
    const shuffled = [...available].sort(() => 0.5 - Math.random()).slice(0, mcqConfig.count);
    setMcqQuestions(shuffled);
    setCurrentMCQIndex(0);
    setMcqScore(0);
    setMcqStreak(0);
    setIsAnswered(false);
    setSelectedOpt(null);
    setMcqState("running");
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
      const xpEarned = mcqScore * (mcqConfig.diff === "hard" ? 20 : 10);
      addXP(xpEarned);
    }
  };

  const handleSaveNote = () => {
    if (!noteTitle && !noteBody) return;
    let updatedNotes;
    if (editingNoteIndex !== null) {
      updatedNotes = [...notes];
      updatedNotes[editingNoteIndex] = { ...updatedNotes[editingNoteIndex], title: noteTitle, body: noteBody, date: new Date().toISOString() };
    } else {
      updatedNotes = [{ title: noteTitle || "Untitled Note", body: noteBody, date: new Date().toISOString() }, ...notes];
      setEditingNoteIndex(0);
    }
    setNotes(updatedNotes);
    upsertUser({ ...user, notes: updatedNotes });
  };

  const deleteNote = (index) => {
    const updated = notes.filter((_, i) => i !== index);
    setNotes(updated);
    if (editingNoteIndex === index) {
      setNoteTitle("");
      setNoteBody("");
      setEditingNoteIndex(null);
    }
    upsertUser({ ...user, notes: updated });
  };

  const createNewNote = () => {
    setEditingNoteIndex(null);
    setNoteTitle("");
    setNoteBody("");
  };

  const statCards = [
    { l: "TOTAL XP", v: progress.xp, i: "⚡", c: "cyan" },
    { l: "STREAK", v: progress.streak, i: "🔥", c: "orange" },
    { l: "RANK LVL", v: progress.level, i: "📊", c: "yellow" },
    { l: "LEVELS DONE", v: Object.values(progress.completedRooms).reduce((a, b) => a + (b?.length || 0), 0), i: "🗺️", c: "green" }
  ];

  return (
    <div className="main-content-wrapper">
      {/* DASHBOARD PAGE */}
      <div className={`page ${activePage === "dashboard" ? "active" : ""}`} id="page-dashboard">
        <div className="dash-v2-header">
           <div className="dash-v2-welcome">
              <div className="v2-eyebrow">WELCOME BACK,</div>
              <div className="v2-name">{user.username.toUpperCase()}</div>
              <div className="v2-badge">LEVEL {progress.level} • SPACE CADET</div>
           </div>
           <div className="dash-v2-xp">
              <div className="v2-xp-label">XP PROGRESS <span>{progress.xp % 500} / 500 XP</span></div>
              <div className="v2-xp-bar"><div className="v2-xp-fill" style={{ width: `${(progress.xp % 500) / 5}%` }}></div></div>
           </div>
        </div>

        <div className="stat-grid v2-stat-grid">
          {statCards.map((s, i) => (
            <div className="stat-card v2-card" key={i}>
              <div className="v2-card-icon">{s.i}</div>
              <div className="v2-card-val">{s.v}</div>
              <div className="v2-card-lbl">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="v2-mission-banner">
           <div className="v2-mission-content">
              <div className="v2-mission-title">⚡ TODAY'S MISSION</div>
              <div className="v2-mission-subtitle">✨ Challenge awaiting — keep your streak!</div>
              <button className="v2-mission-btn" onClick={() => navigate("/daily")}>GO TO DAILY →</button>
           </div>
        </div>

        <div className="sec-title v2-sec-title">LANGUAGE <span>MISSIONS</span></div>
        <div className="lang-grid v2-lang-grid">
          {LANGUAGES.map((l) => (
            <div className="lang-card v2-lang-card" key={l.slug} onClick={() => navigate(`/levels/${l.slug}`)}>
              <div className="v2-locked-badge">LOCKED</div>
              <div className="v2-lang-icon">{l.emoji}</div>
              <div className="v2-lang-name">{l.name}</div>
              <div className="v2-lang-status">LOCKED</div>
              <div className="v2-lang-lock">🔓</div>
            </div>
          ))}
        </div>
      </div>

      {/* MCQ BATTLE PAGE - Updated per Image 1 */}
      {activePage === "mcq" && (
        <div className="page active" id="page-mcq">
           <div className="sec-title">⚔️ MCQ <span>BATTLE</span></div>
           
           {mcqState === "config" && (
             <div className="mcq-v3-layout">
               <div className="mcq-v3-main">
                 <div className="card-box cfg-panel-v3">
                   <div className="cfg-row-v3">
                      <div className="cfg-group-v3">
                        <label className="cfg-label-v3">LANGUAGE</label>
                        <select className="sel sel-v3" value={mcqConfig.lang} onChange={e => setMcqConfig({...mcqConfig, lang: e.target.value})}>
                          {LANGUAGES.map(l => <option key={l.slug} value={l.slug}>{l.emoji} {l.name}</option>)}
                        </select>
                      </div>
                      <div className="cfg-group-v3">
                        <label className="cfg-label-v3">DIFFICULTY</label>
                        <select className="sel sel-v3" value={mcqConfig.diff} onChange={e => setMcqConfig({...mcqConfig, diff: e.target.value})}>
                          <option value="easy">🟢 Easy</option>
                          <option value="medium">🟡 Medium</option>
                          <option value="hard">🔴 Hard</option>
                        </select>
                      </div>
                   </div>
                   <div className="cfg-group-v3">
                     <label className="cfg-label-v3">NUMBER OF QUESTIONS</label>
                     <div className="num-row-v3">
                       {[5, 10, 15, 20, 40].map(n => (
                         <button key={n} className={`num-chip-v3 ${mcqConfig.count === n ? 'active' : ''}`} onClick={() => setMcqConfig({...mcqConfig, count: n})}>{n}</button>
                       ))}
                     </div>
                   </div>
                   <button className="btn-p cyan-btn-v3" onClick={startBattle}>▶ START BATTLE</button>
                 </div>

                 <div className="card-box tips-panel-v3">
                   <div className="v3-sec-lbl">MISSION TIPS</div>
                   <ul className="v3-tip-list">
                     <li>Speed matters – harder questions have shorter timers.</li>
                     <li>Mixed mode is best for XP farming and real interview variety.</li>
                     <li>Read first, then answer – avoid losing points to rushed clicks.</li>
                   </ul>
                 </div>

                 <div className="snap-panel-v3">
                   <div className="v3-sec-lbl">BATTLE SNAPSHOT</div>
                   <div className="snap-grid-v3">
                     <div className="snap-box-v3"><div className="sb-val">{progress.xp}</div><div className="sb-lbl">TOTAL XP</div></div>
                     <div className="snap-box-v3"><div className="sb-val">{mcqStreak}</div><div className="sb-lbl">STREAK</div></div>
                     <div className="snap-box-v3"><div className="sb-val">{progress.level}</div><div className="sb-lbl">RANK LVL</div></div>
                   </div>
                   <p className="v3-snap-hint">Aim for 80%+ to earn XP fast and keep your momentum.</p>
                 </div>
               </div>

               <div className="mcq-v3-side">
                 <div className="card-box brief-card-v3">
                   <div className="v3-sec-lbl">BATTLE BRIEFING</div>
                   <div className="brief-item-v3"><span>LANGUAGE</span><span>{LANGUAGES.find(l => l.slug === mcqConfig.lang)?.name}</span></div>
                   <div className="brief-item-v3"><span>DIFFICULTY</span><span className="diff-val">{mcqConfig.diff.toUpperCase()}</span></div>
                   <div className="brief-item-v3"><span>QUESTIONS</span><span>{mcqConfig.count}</span></div>
                   <div className="brief-item-v3"><span>TIME / Q</span><span>45s</span></div>
                   <div className="brief-item-v3"><span>XP REWARD</span><span>UP TO {mcqConfig.count * 10} XP</span></div>
                   <p className="brief-tip-v3">Tip: Win fast, learn faster. Aim for 80%+ to build momentum.</p>
                 </div>
                 <div className="card-box run-card-v3">
                   <div className="v3-sec-lbl">BEST RUN</div>
                   <div className="empty-run-v3">No runs yet. Start your first battle.</div>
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
                 <div className="q-text">{mcqQuestions[currentMCQIndex]?.q}</div>
                 <div className="q-options">
                   {mcqQuestions[currentMCQIndex]?.o.map((opt, i) => (
                     <button key={i} className={`opt-btn ${selectedOpt === opt ? (opt === mcqQuestions[currentMCQIndex].a ? 'correct' : 'wrong') : ''} ${isAnswered && opt === mcqQuestions[currentMCQIndex].a ? 'correct' : ''}`} onClick={() => handleMcqAnswer(opt)} disabled={isAnswered}>{opt}</button>
                   ))}
                 </div>
                 {isAnswered && (
                   <div className="explanation-box">
                     <p>{mcqQuestions[currentMCQIndex]?.e}</p>
                     <button className="btn-p" onClick={nextMCQ}>{currentMCQIndex + 1 === mcqQuestions.length ? 'FINISH' : 'NEXT QUESTION →'}</button>
                   </div>
                 )}
               </div>
             </div>
           )}

           {mcqState === "results" && (
             <div className="mcq-results">
               <div className="res-score">{Math.round((mcqScore/mcqQuestions.length)*100)}%</div>
               <div className="res-msg">BATTLE COMPLETE</div>
               <button className="btn-p" onClick={() => setMcqState("config")}>BACK TO CONFIG</button>
             </div>
           )}
        </div>
      )}

      {/* FLASHCARDS PAGE */}
      {activePage === "flashcards" && (
        <div className="page active" id="page-flashcards">
          <div className="sec-title">⚡ FLASHCARDS</div>
          <div className="fc-header-row">
            <div className="fc-lang-select">
              <select className="sel fc-sel" value={fcLang} onChange={e => { setFcLang(e.target.value); setFcIndex(0); setFcFlipped(false); }}>
                {LANGUAGES.map(l => <option key={l.slug} value={l.slug}>{l.emoji} {l.name}</option>)}
              </select>
              <span className="fc-hint-text">👆 Click card to flip!</span>
            </div>
            <div className="fc-nav-controls">
               <button className="fc-nav-btn" onClick={() => { setFcIndex(prev => Math.max(0, prev - 1)); setFcFlipped(false); }} disabled={fcIndex === 0}>◀ PREV</button>
               <span className="fc-pg-count">{fcIndex + 1} / {flashcardData[fcLang]?.length || 0}</span>
               <button className="fc-nav-btn" onClick={() => { setFcIndex(prev => (prev + 1) % flashcardData[fcLang].length); setFcFlipped(false); }}>NEXT ▶</button>
            </div>
          </div>

          <div className="fc-arena">
             <div className={`fc-card-main ${fcFlipped ? 'flipped' : ''}`} onClick={() => setFcFlipped(!fcFlipped)}>
                <div className="fc-side fc-front">
                   <div className="fc-content">
                      <div className="fc-q-text">{flashcardData[fcLang]?.[fcIndex]?.q || "Loading..."}</div>
                      <div className="fc-sub-hint">👆 Click to reveal answer</div>
                   </div>
                </div>
                <div className="fc-side fc-back">
                   <div className="fc-content">
                      <div className="fc-a-text">{flashcardData[fcLang]?.[fcIndex]?.a || "Loading..."}</div>
                      <div className="fc-sub-hint">👆 Click to see question</div>
                   </div>
                </div>
             </div>
             
             <div className="fc-feedback-btns">
                <button className="fc-f-btn got-it" onClick={(e) => { e.stopPropagation(); setFcIndex(prev => (prev + 1) % flashcardData[fcLang].length); setFcFlipped(false); }}>✓ GOT IT</button>
                <button className="fc-f-btn again" onClick={(e) => { e.stopPropagation(); setFcFlipped(false); }}>✗ AGAIN</button>
             </div>

             <div className="fc-deck-progress">
                <label>DECK PROGRESS</label>
                <div className="fc-prog-steps">
                   {Array.from({length: 12}).map((_, i) => (
                     <div key={i} className={`fc-step ${i < fcIndex ? 'done' : (i === fcIndex ? 'current' : '')}`}></div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      )}

      {/* DAILY CHALLENGE PAGE */}
      {activePage === "daily" && (
        <div className="page active" id="page-daily">
          <div className="sec-title">📅 DAILY <span>CHALLENGE</span></div>
          <div className="daily-v3-card">
             <div className="daily-v3-header">
                <div className="daily-v3-tag">⚠ EMERGENCY MISSION</div>
                <div className="daily-v3-timer">Resets in: {timeLeft}</div>
             </div>
             {dailyMCQ && (
               <div className="daily-v3-body">
                  <div className="daily-v3-q">{dailyMCQ.q}</div>
                  <div className="daily-v3-opts">
                     {dailyMCQ.o.map((opt, i) => {
                       const letters = ["A", "B", "C", "D"];
                       return (
                         <button key={i} className={`v3-opt-btn ${dailyAnswered ? (opt === dailyMCQ.a ? 'correct' : 'wrong') : ''}`} onClick={() => { if (dailyAnswered) return; setDailyAnswered(true); if (opt === dailyMCQ.a) { playSound("correct"); addXP(50); } else { playSound("wrong"); } }}>
                           <span className="v3-opt-letter">{letters[i]}.</span> {opt}
                         </button>
                       );
                     })}
                  </div>
               </div>
             )}
          </div>

          <div className="daily-v3-streak">
             <div className="v3-streak-top">
                <div className="v3-streak-title">🔥 STREAK</div>
                <div className="v3-streak-val">{progress.streak} Days</div>
             </div>
             <div className="v3-streak-sub">Complete daily challenges every day!</div>
             <div className="v3-streak-bar">
                {Array.from({length: 20}).map((_, i) => (
                  <div key={i} className={`v3-streak-dot ${i < progress.streak ? 'active' : (i === progress.streak ? 'current' : '')}`}></div>
                ))}
             </div>
          </div>
        </div>
      )}

      {/* NOTES PAGE */}
      {activePage === "notes" && (
        <div className="page active" id="page-notes">
          <div className="notes-v3-header">
            <div className="sec-title">📓 MY <span>NOTES</span></div>
            <button className="btn-p cyan-btn" onClick={createNewNote}>+ NEW NOTE</button>
          </div>
          
          <div className="notes-v3-layout">
             <div className="notes-v3-sidebar">
                {notes.length === 0 ? <div className="notes-empty-state">No notes yet.</div> : 
                   notes.map((n, i) => (
                     <div key={i} className={`notes-v3-item ${editingNoteIndex === i ? 'active' : ''}`} onClick={() => { setEditingNoteIndex(i); setNoteTitle(n.title); setNoteBody(n.body); }}>
                        {n.title || "Untitled Note"}
                     </div>
                   ))
                }
             </div>
             <div className="notes-v3-editor">
                <input className="notes-v3-input-title" placeholder="NOTE TITLE..." value={noteTitle} onChange={e => {setNoteTitle(e.target.value); handleSaveNote();}} />
                <textarea className="notes-v3-textarea" placeholder="Write your notes here... ✍️" value={noteBody} onChange={e => {setNoteBody(e.target.value); handleSaveNote();}} />
                <div className="notes-v3-footer">
                   <button className="notes-v3-del-btn" onClick={() => editingNoteIndex !== null && deleteNote(editingNoteIndex)}>🗑 DELETE</button>
                   <span className="notes-v3-status">Auto-saved ✓</span>
                </div>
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

      {/* PROFILE PAGE */}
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
