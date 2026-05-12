import { useNavigate } from "react-router-dom";

export default function LanguageCard({ language, progress = 0 }) {
  const navigate = useNavigate();
  const locked = progress === 0;

  return (
    <div
      className={`lang-card ${locked ? "lang-card-locked" : ""}`}
      onClick={() => navigate(`/levels/${language.slug}`)}
      style={{ cursor: "pointer" }}
    >
      <div className="lang-emoji">{language.emoji}</div>
      <div className="lang-name">{language.name}</div>
      <div className="prog-bar">
        <div
          className="prog-fill"
          style={{ width: `${progress}%`, background: language.color }}
        />
      </div>
      <div className="language-card-meta">
        {locked ? "LOCKED" : `${progress}% done`}
      </div>
      {locked && <div className="lock-icon">🔒</div>}
    </div>
  );
}
