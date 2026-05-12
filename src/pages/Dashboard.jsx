import React, { useMemo, useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LANGUAGES, CREW_COLORS } from "../utils/data";
import { getCurrentUser, upsertUser } from "../services/storage";
import { useGame } from "../context/GameContext";
import { challenges } from "../data/challenges";
import { mcqData, flashcardData } from "../data/mcqData";
import { pythonQuestions } from "../data/quizzes/python";
import Crewmate from "../components/Crewmate";
import CertificateModal from "../components/CertificateModal";
import { SpaceshipSprite, AlienSprite, HeartSprite, CloudSprite } from "../components/PixelSprites";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { progress, addXP, incrementStreak } = useGame();
  const [user, setUser] = useState(() => getCurrentUser());
  
  const activePage = useMemo(() => {
    const validPages = ["mcq", "levels", "flashcards", "daily-challenge", "notes", "certs", "profile"];
    const path = location.pathname.split("/")[1];
    if (validPages.includes(path)) return path;
    if (path === "dashboard") return "dashboard";
    return "dashboard";
  }, [location.pathname]);
  
  // MCQ BATTLE STATE
  const [mcqState, setMcqState] = useState("config"); // config, running, results, review
  const [mcqConfig, setMcqConfig] = useState({ lang: "python", diff: "easy", count: 10 });
  const [currentMCQIndex, setCurrentMCQIndex] = useState(0);
  const [mcqScore, setMcqScore] = useState(0);
  const [mcqStreak, setMcqStreak] = useState(0);
  const [mcqQuestions, setMcqQuestions] = useState([]);
  const [mcqResults, setMcqResults] = useState([]); 
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [mcqTimer, setMcqTimer] = useState(45);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // FLASHCARDS STATE
  const [fcLang, setFcLang] = useState("python");
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  // DAILY STATE
  const [dailyMCQ, setDailyMCQ] = useState(null);
  const [dailyAnswered, setDailyAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState("23:59:59");

  // NOTE STATE
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [notes, setNotes] = useState(user?.notes || []);
  const [editingNoteIndex, setEditingNoteIndex] = useState(null);

  // CERTIFICATE STATE
  const [viewingCert, setViewingCert] = useState(null); // language slug

  // PROFILE STATE
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState(user?.username || "");
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  // Audio refs
  const correctSound = useRef(new Audio("https://assets.mixkit.co/active_storage/sfx/600/600-preview.mp3"));
  const wrongSound = useRef(new Audio("https://assets.mixkit.co/active_storage/sfx/951/951-preview.mp3"));
  const victorySound = useRef(new Audio("https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3"));

  // Timer logic for MCQ
  useEffect(() => {
    let timer;
    if (mcqState === "running" && !isAnswered && mcqTimer > 0) {
      timer = setInterval(() => {
        setMcqTimer(prev => prev - 1);
      }, 1000);
    } else if (mcqTimer === 0 && !isAnswered && mcqState === "running") {
      submitMcqAnswerTimeout(); // Time out
    }
    return () => clearInterval(timer);
  }, [mcqState, isAnswered, mcqTimer]);

  useEffect(() => {
    if (!dailyMCQ) {
      // Build pool from ALL languages and difficulties
      let pool = [];
      Object.keys(mcqData).forEach(lang => {
        ['easy', 'medium', 'hard'].forEach(diff => {
          const qs = mcqData[lang]?.[diff] || [];
          qs.forEach(q => pool.push({
            question: q.q, options: q.o, answer: q.a, explanation: q.e
          }));
        });
      });
      // Also add python quiz questions
      pythonQuestions.forEach(q => pool.push(q));
      
      if (pool.length > 0) {
        // Use date as seed for consistent daily question
        const today = new Date().toDateString();
        let hash = 0;
        for (let i = 0; i < today.length; i++) hash = ((hash << 5) - hash) + today.charCodeAt(i);
        const idx = Math.abs(hash) % pool.length;
        const selectedDaily = pool[idx];
        setDailyMCQ({
          ...selectedDaily,
          options: [...selectedDaily.options].sort(() => 0.5 - Math.random())
        });
      }
    }
  }, [dailyMCQ]);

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
    if (!soundEnabled) return;
    try {
      if (type === "correct") {
        correctSound.current.currentTime = 0;
        correctSound.current.volume = 0.5;
        correctSound.current.play();
      } else if (type === "wrong") {
        wrongSound.current.currentTime = 0;
        wrongSound.current.volume = 0.5;
        wrongSound.current.play();
      } else if (type === "victory") {
        victorySound.current.currentTime = 0;
        victorySound.current.volume = 0.5;
        victorySound.current.play();
      }
    } catch(e) { console.log("Audio play blocked"); }
  };

  const startBattle = () => {
    // Load questions from mcqData for all languages
    const langData = mcqData[mcqConfig.lang];
    if (!langData) {
      alert("No questions found for this language!");
      return;
    }

    // Get questions for selected difficulty
    const rawQuestions = langData[mcqConfig.diff] || [];
    
    // Convert legacy format {q,o,a,e} to standard format
    let source = rawQuestions.map((q, idx) => ({
      id: `${mcqConfig.lang}-${mcqConfig.diff}-${idx}`,
      question: q.q,
      options: [...q.o].sort(() => 0.5 - Math.random()),
      answer: q.a,
      explanation: q.e,
      difficulty: mcqConfig.diff
    }));

    // Also add pythonQuestions if python + matching difficulty
    if (mcqConfig.lang === "python") {
      const pyFiltered = pythonQuestions.filter(q => q.difficulty === mcqConfig.diff).map(q => ({
        ...q,
        options: [...q.options].sort(() => 0.5 - Math.random())
      }));
      source = [...source, ...pyFiltered];
    }

    if (source.length === 0) {
      alert("No questions found for this configuration!");
      return;
    }

    // Shuffle and slice to requested count
    const shuffled = [...source].sort(() => 0.5 - Math.random()).slice(0, mcqConfig.count);
    
    setMcqQuestions(shuffled);
    setMcqResults([]);
    setCurrentMCQIndex(0);
    setMcqScore(0);
    setMcqStreak(0);
    setIsAnswered(false);
    setSelectedOpt(null);
    setMcqTimer(mcqConfig.diff === 'hard' ? 30 : (mcqConfig.diff === 'medium' ? 45 : 60));
    setMcqState("running");
  };

  const handleMcqSelect = (opt) => {
    if (isAnswered) return;
    setSelectedOpt(opt);
  };

  const submitMcqAnswer = () => {
    if (!selectedOpt || isAnswered) return;
    setIsAnswered(true);
    
    const currentQ = mcqQuestions[currentMCQIndex];
    const isCorrect = selectedOpt === currentQ.answer;
    
    setMcqResults(prev => [...prev, { q: currentQ, userAns: selectedOpt, isCorrect }]);

    if (isCorrect) {
      setMcqScore(prev => prev + 1);
      setMcqStreak(prev => prev + 1);
      playSound("correct");
    } else {
      setMcqStreak(0);
      playSound("wrong");
    }
  };

  const submitMcqAnswerTimeout = () => {
    if (isAnswered) return;
    setIsAnswered(true);
    const currentQ = mcqQuestions[currentMCQIndex];
    setMcqResults(prev => [...prev, { q: currentQ, userAns: null, isCorrect: false }]);
    setMcqStreak(0);
    playSound("wrong");
  };

  const nextMCQ = () => {
    if (currentMCQIndex + 1 < mcqQuestions.length) {
      setCurrentMCQIndex(prev => prev + 1);
      setIsAnswered(false);
      setSelectedOpt(null);
      setMcqTimer(mcqConfig.diff === 'hard' ? 30 : (mcqConfig.diff === 'medium' ? 45 : 60));
    } else {
      finishBattle();
    }
  };

  const finishBattle = () => {
    setMcqState("results");
    const xpPerQ = mcqConfig.diff === "hard" ? 25 : (mcqConfig.diff === "medium" ? 15 : 10);
    const xpEarned = mcqScore * xpPerQ;
    addXP(xpEarned);
    if (mcqScore > 0) playSound("victory");
    
    // Persist best run
    const bestRunKey = `best_run_${mcqConfig.lang}_${mcqConfig.diff}`;
    const prevBest = parseInt(localStorage.getItem(bestRunKey) || "0");
    if (mcqScore > prevBest) {
      localStorage.setItem(bestRunKey, mcqScore.toString());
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
    { l: "TOTAL XP", v: progress.xp, i: "XP", c: "cyan", iconCls: "px-icon-xp" },
    { l: "STREAK", v: progress.streak, i: "🔥", c: "orange", iconCls: "px-icon-fire" },
    { l: "RANK LVL", v: progress.level, i: "LVL", c: "yellow", iconCls: "px-icon-lvl" },
    { l: "LEVELS DONE", v: Object.values(progress.completedRooms).reduce((a, b) => a + (b?.length || 0), 0), i: "MAP", c: "green", iconCls: "px-icon-map" }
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
           <div className="dash-v2-stats v2-stat-grid">
             {statCards.map((s, i) => (
               <div key={i} className="v2-stat-card">
                 <div className="v2-stat-icon">
                    <span className={s.iconCls}>{s.i}</span>
                 </div>
                 <div className="v2-stat-val">{s.v}</div>
                 <div className="v2-stat-lbl">{s.l}</div>
               </div>
             ))}
           </div>
        </div>

        <div className="v2-mission-banner">
           <div className="v2-mission-content">
              <div className="v2-mission-title">MISSION ACTIVE</div>
              <div className="v2-mission-subtitle">Daily challenge awaiting — keep your streak!</div>
              <button className="v2-mission-btn" onClick={() => navigate("/daily-challenge")} id="todayMissionBtn">GO TO DAILY →</button>
           </div>
        </div>

        <div className="sec-title v2-sec-title">LANGUAGE <span>MISSIONS</span></div>
        <div className="lang-grid v2-lang-grid">
          {LANGUAGES.map((l) => (
            <div className="lang-card v2-lang-card" key={l.slug} onClick={() => navigate(`/levels/${l.slug}`)}>
              <div className="v2-locked-badge">LOCKED</div>
              <div className="v2-lang-icon"><span className="px-lang-icon">{l.name.substring(0,2).toUpperCase()}</span></div>
              <div className="v2-lang-name">{l.name}</div>
              <div className="v2-lang-status">OPEN</div>
            </div>
          ))}
        </div>
      </div>

      {/* MCQ BATTLE PAGE */}
      {activePage === "mcq" && (
         <div className="page active" id="page-mcq">
           <div className="mcq-top-bar">
             <div className="sec-title">MCQ <span>BATTLE</span></div>
             <button className="btn-out sound-toggle" onClick={() => setSoundEnabled(!soundEnabled)}>
               {soundEnabled ? "SOUND ON" : "SOUND OFF"}
             </button>
           </div>
           
           <div className="mcq-v3-layout">
              <div className="mcq-v3-main">
                {mcqState === "config" && (
                   <>
                     <div className="card-box cfg-panel-v3">
                       <div className="cfg-row-v3">
                          <div className="cfg-group-v3">
                            <label className="cfg-label-v3">LANGUAGE</label>
                            <select className="sel sel-v3" value={mcqConfig.lang} onChange={e => setMcqConfig({...mcqConfig, lang: e.target.value})}>
                              {LANGUAGES.map(l => <option key={l.slug} value={l.slug}>{l.name}</option>)}
                            </select>
                          </div>
                          <div className="cfg-group-v3">
                            <label className="cfg-label-v3">DIFFICULTY</label>
                            <select className="sel sel-v3" value={mcqConfig.diff} onChange={e => setMcqConfig({...mcqConfig, diff: e.target.value})}>
                              <option value="easy">Easy</option>
                              <option value="medium">Medium</option>
                              <option value="hard">Hard</option>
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
                   </>
                )}

                {mcqState === "running" && (
                   <div className="card-box arena-card-v3">
                      <div className="arena-header-v3">
                         <div className="arena-left-v3">
                            <div className="arena-stat-v3">Q {currentMCQIndex + 1}/{mcqQuestions.length}</div>
                            <div className="arena-stat-v3 score-v3">SCORE: {mcqScore}</div>
                         </div>
                         <div className="arena-timer-v3">{mcqTimer}s</div>
                         <button className="quit-btn-v3" onClick={() => setMcqState("config")}>QUIT</button>
                      </div>
                      
                      <div className="arena-body-v3">
                         <div className="arena-tags-v3">
                            <span className={`diff-tag-v3 ${mcqConfig.diff}`}>{mcqConfig.diff.toUpperCase()}</span>
                            <span className="lang-tag-v3">{mcqConfig.lang.toUpperCase()}</span>
                         </div>
                         
                         <div className="arena-question-v3">
                            {mcqQuestions[currentMCQIndex]?.question}
                         </div>
                         
                         <div className="arena-options-v3">
                            {mcqQuestions[currentMCQIndex]?.options.map((opt, i) => {
                               const isCorrect = opt === mcqQuestions[currentMCQIndex].answer;
                               const isSelected = selectedOpt === opt;
                               let className = "opt-btn-v3";
                               if (isAnswered) {
                                 if (isCorrect) className += " correct";
                                 else if (isSelected) className += " wrong";
                               } else if (isSelected) {
                                 className += " selected";
                               }
                               return (
                                 <button key={i} className={className} onClick={() => handleMcqSelect(opt)} disabled={isAnswered}>
                                   <span className="opt-letter-v3">{["A","B","C","D"][i]}.</span> {opt}
                                 </button>
                               );
                            })}
                         </div>

                         {!isAnswered && selectedOpt && (
                            <button className="btn-p cyan-btn-v3" style={{marginTop: '1.5rem', width: 'auto'}} onClick={submitMcqAnswer}>
                              SUBMIT ANSWER
                            </button>
                         )}

                         {isAnswered && (
                            <div className="explanation-box-v3">
                               <div className="exp-title-v3">EXPLANATION</div>
                               <p>{mcqQuestions[currentMCQIndex]?.explanation}</p>
                               <button className="mcq-hint-btn-v3">HINT</button>
                               <button className="btn-p next-btn-v3" onClick={nextMCQ}>
                                 {currentMCQIndex + 1 === mcqQuestions.length ? 'FINISH BATTLE' : 'NEXT QUESTION →'}
                               </button>
                            </div>
                         )}
                      </div>
                   </div>
                )}

                {mcqState === "results" && (
                  <div className="mcq-results-v4">
                    <div className="results-stars-bg">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div key={i} className="res-star" style={{ 
                          top: `${Math.random() * 100}%`, 
                          left: `${Math.random() * 100}%`,
                          animationDelay: `${Math.random() * 3}s`
                        }}></div>
                      ))}
                    </div>

                    <div className="results-inner-v4">
                      <div className="res-header-v4">
                        <span className="res-close-v4" onClick={() => setMcqState("config")}>×</span>
                        <span className="res-title-v4">MCQ <span>BATTLE</span></span>
                      </div>

                      <div className="res-main-v4">
                        <div className="res-trophy-v4"><SpaceshipSprite size={6} className="sprite-float" /></div>
                        <div className="res-score-pixel-v4">{mcqScore} / {mcqQuestions.length}</div>
                        <div className="res-feedback-v4">{mcqScore === mcqQuestions.length ? "EXCELLENT!" : (mcqScore > mcqQuestions.length/2 ? "GREAT JOB!" : "KEEP GOING!")}</div>
                        <div className="res-xp-earned-v4">+{mcqScore * (mcqConfig.diff === 'hard' ? 25 : (mcqConfig.diff === 'medium' ? 15 : 10))} XP EARNED</div>
                        
                        <div className="res-actions-v4">
                          <button className="res-btn-primary-v4" onClick={startBattle}>PLAY AGAIN ↵</button>
                          <button className="res-btn-secondary-v4" onClick={() => setMcqState("config")}>DASHBOARD</button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {mcqState === "end" && (
                   <div className="card-box mcq-end-panel-v3">
                     <div className="v3-end-icon"><SpaceshipSprite size={6} className="sprite-float" /></div>
                     <div className="v3-end-title">MISSION COMPLETE</div>
                     <div className="v3-end-stats">
                        <div className="v3-end-stat"><span>SCORE</span>{mcqScore}/{mcqConfig.count}</div>
                        <div className="v3-end-stat"><span>XP GAINED</span>+{mcqScore * 10} XP</div>
                     </div>
                     <button className="btn-p play-again-v3" onClick={() => {
                        setMcqState("config");
                        setMcqScore(0);
                        setCurrentMCQIndex(0);
                     }}>PLAY AGAIN</button>
                   </div>
                )}
              </div>

              <div className="mcq-v3-side">
                <div className="card-box brief-card-v3">
                  <div className="v3-sec-lbl">BATTLE BRIEFING</div>
                  <div className="brief-item-v3"><span>LANGUAGE</span><span>{LANGUAGES.find(l => l.slug === mcqConfig.lang)?.name}</span></div>
                  <div className="brief-item-v3"><span>DIFFICULTY</span><span className="diff-val">{mcqConfig.diff.toUpperCase()}</span></div>
                  <div className="brief-item-v3"><span>QUESTIONS</span><span>{mcqConfig.count}</span></div>
                  <div className="brief-item-v3"><span>TIME / Q</span><span>{mcqConfig.diff === 'hard' ? 30 : (mcqConfig.diff === 'medium' ? 45 : 60)}s</span></div>
                  <div className="brief-item-v3"><span>XP REWARD</span><span>UP TO {mcqConfig.count * (mcqConfig.diff === 'hard' ? 25 : (mcqConfig.diff === 'medium' ? 15 : 10))} XP</span></div>
                  <p className="brief-tip-v3">Tip: Win fast, learn faster. Aim for 80%+ to build momentum.</p>
                </div>
                <div className="card-box run-card-v3">
                  <div className="v3-sec-lbl">BEST RUN</div>
                  <div className="empty-run-v3">
                    {localStorage.getItem(`best_run_${mcqConfig.lang}_${mcqConfig.diff}`) ? 
                      `${localStorage.getItem(`best_run_${mcqConfig.lang}_${mcqConfig.diff}`)} / ${mcqConfig.count} Correct` : 
                      "No runs yet. Start your first battle."}
                  </div>
                </div>
              </div>
           </div>
        </div>
      )}

      {/* FLASHCARDS PAGE */}
      {activePage === "flashcards" && (
        <div className="page active" id="page-flashcards">
          <div className="sec-title">⚡ FLASHCARDS</div>
          <div className="fc-header-row">
            <div className="fc-lang-select">
              <select className="sel fc-sel" value={fcLang} onChange={e => { setFcLang(e.target.value); setFcIndex(0); setFcFlipped(false); }}>
                {LANGUAGES.map(l => <option key={l.slug} value={l.slug}>{l.name}</option>)}
              </select>
              <span className="fc-hint-text">CLICK CARD TO FLIP</span>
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
                      <div className="fc-q-text">
                        {flashcardData[fcLang] && flashcardData[fcLang].length > 0 
                          ? flashcardData[fcLang][fcIndex]?.q 
                          : "No cards available for this language."}
                      </div>
                      <div className="fc-sub-hint">CLICK TO REVEAL ANSWER</div>
                   </div>
                </div>
                <div className="fc-side fc-back">
                   <div className="fc-content">
                      <div className="fc-a-text">
                        {flashcardData[fcLang] && flashcardData[fcLang].length > 0 
                          ? flashcardData[fcLang][fcIndex]?.a 
                          : "Explore more to unlock content!"}
                      </div>
                      <div className="fc-sub-hint">CLICK TO SEE QUESTION</div>
                   </div>
                </div>
             </div>
             
             <div className="fc-feedback-btns">
                <button className="fc-f-btn got-it" onClick={(e) => { e.stopPropagation(); playSound("correct"); setFcIndex(prev => (prev + 1) % flashcardData[fcLang].length); setFcFlipped(false); }}>✓ GOT IT</button>
                <button className="fc-f-btn again" onClick={(e) => { e.stopPropagation(); setFcFlipped(false); }}>✗ AGAIN</button>
             </div>

             <div className="fc-deck-progress">
                <label>DECK PROGRESS</label>
                <div className="fc-prog-steps">
                   {Array.from({length: flashcardData[fcLang]?.length || 10}).map((_, i) => (
                     <div key={i} className={`fc-step ${i < fcIndex ? 'done' : (i === fcIndex ? 'current' : '')}`}></div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      )}

      {/* DAILY CHALLENGE PAGE */}
      {activePage === "daily-challenge" && (
        <div className="page active" id="page-daily">
          <div className="sec-title">DAILY <span>CHALLENGE</span></div>
          <div className="daily-v3-card">
             <div className="daily-v3-header">
                <div className="daily-v3-tag">EMERGENCY MISSION</div>
                <div className="daily-v3-timer">RESETS IN: {timeLeft}</div>
             </div>
             {dailyMCQ && (
               <div className="daily-v3-body">
                  <div className="daily-v3-q">{dailyMCQ.question || dailyMCQ.q}</div>
                  <div className="daily-v3-opts">
                     {(dailyMCQ.options || dailyMCQ.o)?.map((opt, i) => {
                       const letters = ["A", "B", "C", "D"];
                       const isCorrect = opt === (dailyMCQ.answer || dailyMCQ.a);
                       const isSelected = selectedOpt === opt;
                       let className = "v3-opt-btn";
                       if (dailyAnswered) {
                         if (isCorrect) className += " correct";
                         else if (isSelected) className += " wrong";
                       } else if (isSelected) {
                         className += " selected";
                       }
                       return (
                          <button key={i} className={className} onClick={() => {
                            if (dailyAnswered) return;
                            setSelectedOpt(opt);
                          }}>
                           <span className="v3-opt-letter">{letters[i]}.</span> {opt}
                         </button>
                       );
                     })}
                  </div>
                  {!dailyAnswered && selectedOpt && (
                     <button className="btn-p cyan-btn-v3" style={{marginTop: '1.5rem'}} onClick={() => {
                       setDailyAnswered(true);
                       if (selectedOpt === (dailyMCQ.answer || dailyMCQ.a)) {
                         playSound("correct");
                         addXP(50);
                         incrementStreak();
                       } else {
                         playSound("wrong");
                       }
                     }}>
                       SUBMIT ANSWER
                     </button>
                  )}
               </div>
             )}
          </div>

          <div className="daily-v3-streak">
              <div className="v3-streak-top">
                 <div className="v3-streak-title">STREAK</div>
                 <div className="v3-streak-val">{progress.streak} {progress.streak === 1 ? 'Day' : 'Days'}</div>
              </div>
              <div className="v3-streak-sub">Complete daily challenges every day!</div>
              <div className="v3-streak-bar">
                 {Array.from({length: 14}).map((_, i) => {
                   const isActive = i < progress.streak;
                   const isCurrent = i === progress.streak;
                   return (
                     <div key={i} className="v3-streak-cell">
                       <div className={`v3-streak-dot ${isActive ? 'active' : ''} ${isCurrent ? 'current' : ''}`}>
                         {isActive && '✓'}
                       </div>
                       <div className="v3-streak-label">D{i + 1}</div>
                     </div>
                   );
                 })}
              </div>
              {progress.streak > 0 && (
                <div className="v3-streak-msg">
                  {progress.streak >= 7 ? '🏆 UNSTOPPABLE! Keep it going!' :
                   progress.streak >= 3 ? '🔥 On fire! Don\'t break the chain!' :
                   '💪 Great start! Come back tomorrow!'}
                </div>
              )}
           </div>
        </div>
      )}

      {/* NOTES PAGE */}
      {activePage === "notes" && (
        <div className="page active" id="page-notes">
          <div className="notes-v3-header">
            <div className="sec-title">MY <span>NOTES</span></div>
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
                <textarea className="notes-v3-textarea" placeholder="Write your notes here..." value={noteBody} onChange={e => {setNoteBody(e.target.value); handleSaveNote();}} />
                <div className="notes-v3-footer">
                   <button className="notes-v3-del-btn" onClick={() => editingNoteIndex !== null && deleteNote(editingNoteIndex)}>DELETE</button>
                   <span className="notes-v3-status">AUTO-SAVED</span>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* CERTIFICATIONS PAGE */}
      {activePage === "certs" && (
        <div className="page active" id="page-certs">
          <div className="certs-v2-header">
             <div className="sec-title">CERTIFICATES</div>
             <p className="certs-v2-subtitle">Complete MCQs and levels in each language to earn certificates!</p>
          </div>
          
          <div className="certs-v2-grid">
            {LANGUAGES.map(l => {
              const done = (progress.completedRooms[l.slug] || []).length;
              const total = 50; // Match Image 2's baseline
              const percent = Math.min(Math.round((done / total) * 100), 100);
              const isCertified = done >= total && total > 0;
              
              return (
                <div className={`certs-v2-card ${isCertified ? 'unlocked' : ''}`} key={l.slug}>
                  <div className="certs-v2-icon"><span className="px-lang-icon">{l.name.substring(0,2).toUpperCase()}</span></div>
                  <div className="certs-v2-name">{l.name.toUpperCase()}</div>
                  <div className="certs-v2-requirement">Complete all 50 levels</div>
                  
                  <div className="certs-v2-progress-wrap">
                     <div className="certs-v2-percent">{percent}% complete</div>
                     <div className="certs-v2-bar-bg">
                        <div className="certs-v2-bar-fill" style={{ width: `${percent}%` }}></div>
                     </div>
                  </div>
                  
                  {isCertified && (
                    <button className="certs-v2-btn" onClick={() => setViewingCert(l.slug)}>
                      VIEW CERTIFICATE
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          
          {viewingCert && (
            <CertificateModal 
              language={LANGUAGES.find(l => l.slug === viewingCert)?.name} 
              user={user} 
              onClose={() => setViewingCert(null)} 
            />
          )}
        </div>
      )}

      {/* PROFILE PAGE */}
      {activePage === "profile" && (() => {
        const totalLevels = Object.values(progress.completedRooms).reduce((a, b) => a + (b?.length || 0), 0);
        const totalNotes = (user.notes || []).length;
        const totalCerts = LANGUAGES.filter(l => {
          const done = (progress.completedRooms[l.slug] || []).length;
          return done >= 50;
        }).length;

        const getRankTitle = () => {
          if (progress.level >= 50) return "LEGENDARY CAPTAIN";
          if (progress.level >= 30) return "ELITE COMMANDER";
          if (progress.level >= 20) return "SENIOR ENGINEER";
          if (progress.level >= 10) return "SPACE NAVIGATOR";
          if (progress.level >= 5) return "JUNIOR PILOT";
          return "SPACE CADET";
        };

        const handleSaveName = () => {
          if (newName.trim() && newName.trim() !== user.username) {
            const updated = { ...user, username: newName.trim() };
            setUser(updated);
            upsertUser(updated);
          }
          setEditingName(false);
        };

        const handleAvatarChange = (colorHex) => {
          const updated = { ...user, avatarColor: colorHex };
          setUser(updated);
          upsertUser(updated);
          setShowAvatarPicker(false);
        };

        const profileStats = [
          { label: "TOTAL XP", value: progress.xp, icon: "XP" },
          { label: "STREAK", value: progress.streak, icon: "🔥" },
          { label: "LEVELS", value: totalLevels, icon: "MAP" },
          { label: "NOTES", value: totalNotes, icon: "TXT" },
          { label: "CERTS", value: totalCerts, icon: "CRT" },
          { label: "LEVEL", value: progress.level, icon: "LVL" }
        ];

        return (
          <div className="page active" id="page-profile">
            <div className="sec-title">MY <span>PROFILE</span></div>

            {/* Profile Hero Card */}
            <div className="prof-v2-hero">
              <div className="prof-v2-avatar-wrap" onClick={() => setShowAvatarPicker(!showAvatarPicker)}>
                <Crewmate color={user.avatarColor || "#c51111"} size={100} />
                <div className="prof-v2-avatar-edit">EDIT</div>
              </div>
              
              <div className="prof-v2-info">
                {editingName ? (
                  <div className="prof-v2-name-edit">
                    <input
                      className="prof-v2-name-input"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSaveName()}
                      autoFocus
                      maxLength={20}
                    />
                    <button className="prof-v2-save-btn" onClick={handleSaveName}>SAVE</button>
                    <button className="prof-v2-cancel-btn" onClick={() => { setEditingName(false); setNewName(user.username); }}>X</button>
                  </div>
                ) : (
                  <div className="prof-v2-name-row">
                    <div className="prof-v2-name">{user.username.toUpperCase()}</div>
                    <button className="prof-v2-edit-btn" onClick={() => setEditingName(true)}>EDIT</button>
                  </div>
                )}
                <div className="prof-v2-meta">Joined: {new Date(user.joined || Date.now()).toLocaleDateString()}</div>
                <div className="prof-v2-rank">
                  <span className="prof-v2-rank-badge">Level {progress.level}</span>
                  <span className="prof-v2-rank-title">{getRankTitle()}</span>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="prof-v2-stats-grid">
              {profileStats.map((s, i) => (
                <div className="prof-v2-stat" key={i}>
                  <div className="prof-v2-stat-icon">{s.icon}</div>
                  <div className="prof-v2-stat-val">{s.value}</div>
                  <div className="prof-v2-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Avatar Picker */}
            {showAvatarPicker && (
              <div className="prof-v2-avatar-section">
                <div className="prof-v2-section-title">CHANGE AVATAR</div>
                <div className="prof-v2-color-grid">
                  {Object.entries(CREW_COLORS).map(([name, hex]) => (
                    <div
                      key={name}
                      className={`prof-v2-color-item ${user.avatarColor === hex ? "active" : ""}`}
                      onClick={() => handleAvatarChange(hex)}
                    >
                      <Crewmate color={hex} size={52} />
                      <div className="prof-v2-color-name">{name.toUpperCase()}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* XP Progress to next level */}
            <div className="prof-v2-xp-section">
              <div className="prof-v2-section-title">XP PROGRESS</div>
              <div className="prof-v2-xp-card">
                <div className="prof-v2-xp-info">
                  <span>Level {progress.level}</span>
                  <span>{progress.xp % 1000} / 1000 XP to next level</span>
                </div>
                <div className="prof-v2-xp-bar">
                  <div className="prof-v2-xp-fill" style={{ width: `${(progress.xp % 1000) / 10}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
