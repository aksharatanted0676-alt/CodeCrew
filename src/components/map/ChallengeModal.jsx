import React, { useState } from "react";
import { useGame } from "../../context/GameContext";
import { SpaceshipSprite, AlienSprite, HeartSprite, CloudSprite, StarSprite } from "../PixelSprites";

export default function ChallengeModal({ challenge, language, onClose }) {
  const [answer, setAnswer] = useState(challenge.starterCode || "");
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const { completeRoom, playSound } = useGame();

  const handleSubmit = () => {
    const isCorrect =
      answer.trim().replace(/\s+/g, " ") ===
      challenge.correctAnswer.trim().replace(/\s+/g, " ");

    if (isCorrect) {
      setFeedback({ type: "ok", text: "CONGRATS!" });
      playSound("success");
      setTimeout(() => {
        completeRoom(language, challenge.id, challenge.xpReward);
        onClose();
      }, 2000);
    } else {
      setFeedback({ type: "fail", text: "INVASION!" });
      playSound("failure");
      setTimeout(() => setFeedback(null), 2500);
    }
  };

  return (
    <div className="overlay open" id="pzOverlay" onClick={(e) => e.target.id === "pzOverlay" && onClose()}>
      <div className={`px-modal ${feedback ? 'blue-modal' : ''}`}>
        
        {/* Feedback overlay */}
        {feedback && (
          <div className="px-fb-view" style={{ textAlign: 'center', padding: '20px' }}>
            {feedback.type === "ok" ? (
               <div className="sprite-float" style={{ marginBottom: '20px' }}>
                 <SpaceshipSprite size={8} />
               </div>
            ) : (
               <div className="sprite-float" style={{ marginBottom: '20px' }}>
                 <AlienSprite size={8} />
               </div>
            )}
            <h1 className="px-modal-title" style={{ fontSize: '32px', marginBottom: '10px' }}>{feedback.text}</h1>
            <div className="px-hearts" style={{ marginBottom: '20px' }}>
              <HeartSprite size={3} />
              <HeartSprite size={3} />
              <HeartSprite size={3} />
            </div>
            {feedback.type === "fail" && (
              <button className="px-fb-btn" onClick={() => setFeedback(null)} style={{ background: '#FFF', color: '#000', border: '4px solid #000', boxShadow: '4px 4px 0 #000', padding: '15px 30px', fontFamily: "'Press Start 2P'"}}>TRY AGAIN</button>
            )}
          </div>
        )}

        {!feedback && (
          <>
            {/* Header */}
            <div className="px-modal-head" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <SpaceshipSprite size={3} />
                <h1 className="px-modal-title" style={{ fontSize: '18px', margin: 0 }}>QUIZ PIXEL SPACESHIP</h1>
              </div>
              <button className="px-modal-close" onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#FFF', fontSize: '20px', cursor: 'pointer', fontFamily: "'Press Start 2P'" }}>X</button>
            </div>
            
            <div className="px-hearts" style={{ justifyContent: 'center', marginBottom: '20px' }}>
               <HeartSprite size={3} />
               <HeartSprite size={3} />
               <HeartSprite size={3} />
               <HeartSprite size={3} />
               <HeartSprite size={3} />
            </div>

        {/* Title */}
        <h2 className="px-modal-title">{challenge.title}</h2>

        {/* Question section */}
        <div className="px-modal-question">
          <div className="px-q-label">PIXEL QUIZ</div>
          <div className="px-q-text">{challenge.description}</div>
        </div>

        {/* Answer section */}
        {challenge.type === "mcq" ? (
          <div className="px-opts-grid">
            {challenge.options.map((opt, i) => {
              const letters = ["A", "B", "C", "D"];
              return (
                <button
                  key={opt}
                  className={`px-opt-btn ${answer === opt ? "selected" : ""}`}
                  onClick={() => setAnswer(opt)}
                >
                  <div className="px-checkbox"></div>
                  <span className="px-opt-text">{opt}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="px-code-wrap">
            <div className="px-code-label">YOUR ANSWER:</div>
            <textarea
              className="px-code-input"
              placeholder="Write your answer or code here..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            ></textarea>
          </div>
        )}

        {/* Actions */}
        <div className="px-modal-actions" style={{ display: 'flex', gap: '10px', marginTop: '20px', justifyContent: 'center' }}>
          <button className="px-submit-btn" onClick={handleSubmit} style={{ background: '#FFF', color: '#000', border: '4px solid #000', boxShadow: '4px 4px 0 #000', padding: '15px 30px', fontFamily: "'Press Start 2P'"}}>SUBMIT</button>
        </div>

        {showHint && (
          <div className="px-hint-box" style={{ background: '#FFF', padding: '10px', border: '4px solid #000', marginTop: '15px', color: '#000' }}>
            <span className="px-hint-icon">HINT:</span> {challenge.hints[0]}
          </div>
        )}
          </>
        )}
      </div>
    </div>
  );
}
