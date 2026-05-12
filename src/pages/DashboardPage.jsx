import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LANGUAGES } from "../utils/data";
import { clearCurrentUser, getCurrentUser, upsertUser } from "../services/storage";

const pages = ["dashboard", "flashcards", "daily", "notes", "profile"];

export default function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => getCurrentUser());
  const [page, setPage] = useState("dashboard");
  const [note, setNote] = useState("");
  const [flashIdx, setFlashIdx] = useState(0);

  const flashcards = useMemo(
    () => LANGUAGES.map((l) => ({ q: `What is ${l.name}?`, a: `${l.name} mission track in CodeCrew with puzzles and XP.` })),
    []
  );

  if (!user) return null;

  const persist = (next) => {
    setUser(next);
    upsertUser(next);
  };

  const addXP = (amount) => {
    const xp = user.xp + amount;
    persist({ ...user, xp, level: Math.floor(xp / 500) + 1 });
  };

  return (
    <>
      <nav className="sidebar">
        <div className="sb-logo"><div className="sb-logo-txt">CODE<b>CREW</b></div></div>
        <div className="sb-user">
          <div style={{ flex: 1 }}>
            <span className="sb-uname">{user.username.toUpperCase()}</span>
            <span className="sb-xp">{user.xp} XP</span>
            <div className="xp-bar"><div className="xp-fill" style={{ width: `${(user.xp % 500) / 5}%` }} /></div>
          </div>
        </div>
        <div className="sb-nav">
          {pages.map((p) => (
            <button key={p} className={`nav-btn ${page === p ? "active" : ""}`} onClick={() => setPage(p)}>
              {p.toUpperCase()}
            </button>
          ))}
          <button
            className="nav-btn"
            onClick={() => {
              clearCurrentUser();
              navigate("/auth");
            }}
          >
            LOGOUT
          </button>
        </div>
      </nav>

      <div className="topbar">
        <div className="tb-title">{page.toUpperCase()}</div>
        <div className="tb-right">
          <div className="streak-pill">🔥 {user.streak} DAYS</div>
          <div id="tbXP">⚡ {user.xp} XP</div>
        </div>
      </div>

      <div className="main">
        <div className="page active">
          {page === "dashboard" && (
            <>
              <div className="sec-title">WELCOME <span>{user.username.toUpperCase()}</span></div>
              <div className="stat-grid">
                <div className="stat-card"><div className="stat-val">{user.xp}</div><div className="stat-lbl">TOTAL XP</div></div>
                <div className="stat-card"><div className="stat-val">{user.level}</div><div className="stat-lbl">LEVEL</div></div>
                <div className="stat-card"><div className="stat-val">{user.streak}</div><div className="stat-lbl">STREAK</div></div>
              </div>
              <div className="lang-grid">
                {LANGUAGES.map((lang) => (
                  <div className="lang-card" key={lang.id} onClick={() => addXP(10)}>
                    <div className="lang-emoji">{lang.emoji}</div>
                    <div className="lang-name">{lang.name}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {page === "flashcards" && (
            <>
              <div className="sec-title">FLASH <span>CARDS</span></div>
              <div className="card-box">
                <div className="c-q">{flashcards[flashIdx].q}</div>
                <div className="c-a" style={{ marginTop: "1rem" }}>{flashcards[flashIdx].a}</div>
                <div style={{ marginTop: "1rem", display: "flex", gap: ".6rem" }}>
                  <button className="btn-out" onClick={() => setFlashIdx((i) => Math.max(i - 1, 0))}>PREV</button>
                  <button className="btn-p" onClick={() => { setFlashIdx((i) => Math.min(i + 1, flashcards.length - 1)); addXP(5); }}>
                    NEXT +5XP
                  </button>
                </div>
              </div>
            </>
          )}

          {page === "daily" && (
            <div className="daily-hero">
              <div className="d-badge">EMERGENCY MISSION</div>
              <div className="d-q">Answer one daily challenge to keep your streak alive.</div>
              <button className="btn-p" onClick={() => persist({ ...user, streak: user.streak + 1, dailyDone: true, xp: user.xp + 100 })}>
                COMPLETE DAILY (+100 XP)
              </button>
            </div>
          )}

          {page === "notes" && (
            <div className="note-ed">
              <input className="nt-title" placeholder="NOTE TITLE..." />
              <textarea className="nt-body" value={note} onChange={(e) => setNote(e.target.value)} />
              <button
                className="btn-p"
                onClick={() => {
                  const notes = [...(user.notes || []), { title: "Note", body: note, date: Date.now() }];
                  persist({ ...user, notes });
                }}
              >
                SAVE NOTE
              </button>
            </div>
          )}

          {page === "profile" && (
            <div className="prof-hero">
              <div>
                <div id="profName">{user.username.toUpperCase()}</div>
                <div id="profJoined">Joined: {new Date(user.joined).toLocaleDateString()}</div>
                <div id="profLevel">Level {user.level}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
