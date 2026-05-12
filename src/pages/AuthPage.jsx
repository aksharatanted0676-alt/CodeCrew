import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CREW_COLORS, LANGUAGES, ONBOARD_QUESTIONS } from "../utils/data";
import { getUsers, setCurrentUserName, upsertUser } from "../services/storage";
import Crewmate from "../components/Crewmate";

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const signupStart = useMemo(() => new URLSearchParams(location.search).get("signup") === "true", [location.search]);
  const [tab, setTab] = useState(signupStart ? "signup" : "login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const [step, setStep] = useState(signupStart ? "avatar" : "auth");
  const [avatar, setAvatar] = useState("red");
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});

  const doLogin = () => {
    const user = getUsers().find((u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
    if (!user) return setErr("Crewmate not found. Check credentials!");
    setCurrentUserName(user.username);
    navigate("/dashboard");
  };

  const submitSignup = () => {
    if (username.trim().length < 3 || password.length < 4) return setErr("Username min 3 chars, password min 4 chars.");
    if (getUsers().some((u) => u.username.toLowerCase() === username.toLowerCase())) return setErr("Username taken.");
    setStep("questions");
  };

  const finalizeSignup = () => {
    const goalMap = { 0: ["html", "javascript"], 1: ["python", "javascript"], 2: ["python", "c"], 3: ["c", "cpp"] };
    const suggested = goalMap[answers.goal] || ["python", "javascript"];
    const user = {
      username,
      password,
      avatar,
      avatarColor: CREW_COLORS[avatar],
      xp: 0,
      level: 1,
      streak: 0,
      completedMCQ: {},
      completedLevels: {},
      notes: [],
      dailyDone: false,
      certs: {},
      theme: "dark",
      suggested,
      joined: new Date().toISOString(),
      lastLogin: new Date().toDateString(),
      streakHistory: [],
    };
    upsertUser(user);
    setCurrentUserName(username);
    navigate("/dashboard");
  };

  return (
    <div id="authScreen" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", width: "100%", background: "transparent" }}>
      {step === "auth" && (
        <div className="auth-container">
          <div className="auth-logo">
            <div className="auth-logo-text">CODE<span>CREW</span></div>
          </div>
          <div className="auth-card">
            <div className="tab-row">
              <button className={`tab-btn ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>LOGIN</button>
              <button className={`tab-btn ${tab === "signup" ? "active" : ""}`} onClick={() => setTab("signup")}>NEW CREW</button>
            </div>
            {tab === "login" ? (
              <>
                <div className="form-group"><label>USERNAME</label><input value={username} onChange={(e) => setUsername(e.target.value)} /></div>
                <div className="form-group"><label>PASSWORD</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
                {err && <div className="auth-error" style={{ display: "block" }}>{err}</div>}
                <button className="submit-btn" onClick={doLogin}>BEAM ME IN 🚀</button>
              </>
            ) : (
              <>
                <button className="submit-btn" onClick={() => setStep("avatar")}>BEGIN ONBOARDING STORY 🎬</button>
                <p style={{ marginTop: "1rem", textAlign: "center" }}>
                  Already have an account? <button className="story-skip" onClick={() => setTab("login")}>Login →</button>
                </p>
              </>
            )}
            <p style={{ marginTop: "1rem", textAlign: "center" }}><Link to="/">← Back to Home</Link></p>
          </div>
        </div>
      )}

      {step === "avatar" && (
        <div id="avatarScreen" style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", gap: "1rem" }}>
          <div className="avatar-title" style={{ marginBottom: "1rem" }}>CHOOSE YOUR CREWMATE</div>
          <div className="avatar-grid">
            {Object.keys(CREW_COLORS).map((name) => (
              <button key={name} className={`avatar-option ${avatar === name ? "selected" : ""}`} onClick={() => setAvatar(name)}>
                <Crewmate color={CREW_COLORS[name]} size={60} />
                <div className="avatar-label">{name.toUpperCase()}</div>
              </button>
            ))}
          </div>
          <div className="un-box">
            <input className="un-input" placeholder="ENTER USERNAME..." value={username} onChange={(e) => setUsername(e.target.value)} />
            <input className="un-input" type="password" placeholder="SET PASSWORD..." value={password} onChange={(e) => setPassword(e.target.value)} />
            {err && <div className="auth-error" style={{ display: "block" }}>{err}</div>}
            <button className="story-next-btn" onClick={submitSignup}>NEXT ▶</button>
          </div>
        </div>
      )}

      {step === "questions" && (
        <div id="questionsScreen" style={{ display: "flex" }}>
          <div className="q-box">
            <div className="q-num">QUESTION {qIdx + 1} / {ONBOARD_QUESTIONS.length}</div>
            <div className="q-text">{ONBOARD_QUESTIONS[qIdx].q}</div>
            <div className="q-options">
              {ONBOARD_QUESTIONS[qIdx].opts.map((opt, i) => (
                <button
                  key={opt}
                  className={`q-opt ${answers[ONBOARD_QUESTIONS[qIdx].key] === i ? "selected" : ""}`}
                  onClick={() => {
                    const key = ONBOARD_QUESTIONS[qIdx].key;
                    const next = { ...answers, [key]: i };
                    setAnswers(next);
                    if (qIdx < ONBOARD_QUESTIONS.length - 1) setQIdx((v) => v + 1);
                    else finalizeSignup();
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
