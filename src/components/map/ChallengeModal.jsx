import React, { useState } from "react";
import { useGame } from "../../context/GameContext";

export default function ChallengeModal({ challenge, language, onClose }) {
  const [answer, setAnswer] = useState(challenge.starterCode || "");
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'ok' | 'fail', text: string }
  const { completeRoom, playSound } = useGame();

  const handleSubmit = () => {
    const isCorrect =
      answer.trim().replace(/\s+/g, " ") ===
      challenge.correctAnswer.trim().replace(/\s+/g, " ");

    if (isCorrect) {
      setFeedback({
        type: "ok",
        text: `✓ SYSTEM ACCESS GRANTED (+${challenge.xpReward} XP)`,
      });
      playSound("success");
      setTimeout(() => {
        completeRoom(language, challenge.id, challenge.xpReward);
        onClose();
      }, 1500);
    } else {
      setFeedback({ type: "fail", text: "✖ ACCESS DENIED: SYNTAX ERROR" });
      playSound("failure");
      setTimeout(() => setFeedback(null), 2500);
    }
  };

  return (
    <div className="overlay open" id="pzOverlay" onClick={(e) => e.target.id === "pzOverlay" && onClose()}>
      <div className="pz-box">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: ".9rem" }}>
          <div>
            <div className="pz-tag" id="pzTag">
              {language.toUpperCase()} • {challenge.room.toUpperCase()}
            </div>
            <div className="pz-title" id="pzTitle">
              {challenge.title}
            </div>
          </div>
          <button
            className="btn-p btn-red"
            style={{ padding: ".4rem .85rem", fontSize: ".34rem", flexShrink: 0, marginLeft: "1rem" }}
            onClick={onClose}
          >
            ✕ CLOSE
          </button>
        </div>
        <div className="pz-desc" id="pzDesc">
          {challenge.description}
        </div>
        <label
          style={{
            fontFamily: "'Press Start 2P'",
            fontSize: ".36rem",
            color: "var(--grey)",
            display: "block",
            marginBottom: ".38rem",
          }}
        >
          YOUR ANSWER:
        </label>
        
        {challenge.type === "mcq" ? (
          <div className="mcq-opts-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.6rem', marginBottom: '1.2rem' }}>
            {challenge.options.map((opt, i) => (
              <button
                key={opt}
                className={`nav-btn ${answer === opt ? "active" : ""}`}
                onClick={() => setAnswer(opt)}
                style={{ width: '100%', fontSize: '.42rem', padding: '.6rem' }}
              >
                <span style={{ opacity: 0.5, marginRight: '6px' }}>{String.fromCharCode(65 + i)}.</span> {opt}
              </button>
            ))}
          </div>
        ) : (
          <textarea
            className="code-inp"
            id="pzAns"
            placeholder="Write your answer or code here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          ></textarea>
        )}

        <div style={{ display: "flex", gap: ".55rem", flexWrap: "wrap", marginBottom: ".4rem" }}>
          <button className="hint-btn" onClick={() => setShowHint(true)}>
            💡 HINT
          </button>
          <button className="btn-p" style={{ fontSize: ".4rem", padding: ".52rem 1.1rem" }} onClick={handleSubmit}>
            ✓ SUBMIT
          </button>
        </div>
        {showHint && (
          <div className="hint-box" id="hintBox" style={{ display: "block" }}>
            {challenge.hints[0]}
          </div>
        )}
        {feedback && (
          <div className={`pz-fb ${feedback.type}`} id="pzFb" style={{ display: "block" }}>
            {feedback.text}
          </div>
        )}
      </div>
    </div>
  );
}
