import { Link, useParams } from "react-router-dom";
import { useMemo } from "react";
import { LANGUAGES } from "../utils/data";

export default function QuizPage() {
  const { language } = useParams();

  const selectedLanguage = useMemo(
    () => LANGUAGES.find((item) => item.slug === language),
    [language]
  );

  if (!language) {
    return (
      <div className="main" style={{ marginLeft: 0, paddingTop: "5rem" }}>
        <div className="card-box">Loading quiz...</div>
      </div>
    );
  }

  if (!selectedLanguage) {
    return (
      <div className="main" style={{ marginLeft: 0, paddingTop: "5rem" }}>
        <div className="card-box">
          <div className="sec-title">QUIZ <span>NOT FOUND</span></div>
          <p style={{ fontFamily: "'Share Tech Mono'" }}>
            The language quiz for <b>{language}</b> does not exist.
          </p>
          <Link className="btn-p" to="/dashboard" style={{ display: "inline-flex", marginTop: "1rem" }}>
            RETURN TO DASHBOARD
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="main" style={{ marginLeft: 0, paddingTop: "5rem" }}>
      <div className="page active">
        <div className="sec-title">
          {selectedLanguage.emoji} {selectedLanguage.name.toUpperCase()} <span>QUIZ</span>
        </div>
        <div className="card-box">
          <p style={{ fontFamily: "'Share Tech Mono'", fontSize: ".95rem", lineHeight: 1.7 }}>
            You opened the {selectedLanguage.name} quiz route: <b>/quiz/{selectedLanguage.slug}</b>
          </p>
          <p style={{ fontFamily: "'Share Tech Mono'", color: "var(--grey)", marginTop: ".5rem" }}>
            Quiz engine can be mounted here dynamically while preserving the current futuristic interface.
          </p>
          <div style={{ display: "flex", gap: ".75rem", marginTop: "1rem", flexWrap: "wrap" }}>
            <Link className="btn-p" to="/dashboard">
              BACK TO DASHBOARD
            </Link>
            <Link className="btn-out" to={`/quiz/${selectedLanguage.slug}`}>
              REFRESH QUIZ ROUTE
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
