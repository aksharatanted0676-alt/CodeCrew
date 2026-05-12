import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { LANGUAGES } from "../utils/data";
import { getCurrentUserName } from "../services/storage";

export default function HomePage() {
  const [filter, setFilter] = useState("all");
  const filtered = useMemo(() => {
    if (filter === "all") return LANGUAGES;
    return LANGUAGES.filter((l) => l.category.includes(filter));
  }, [filter]);

  return (
    <div className="home-root">
      <div className="stars" />
      <nav id="navbar">
        <div className="nav-logo">
          <svg viewBox="0 0 34 40">
            <path d="M17 0 L34 10 L34 30 L17 40 L0 30 L0 10 Z" fill="var(--cyan)" opacity="0.2" />
            <path d="M17 5 L30 13 L30 27 L17 35 L4 27 L4 13 Z" fill="var(--cyan)" />
          </svg>
          <div className="logo-text">
            CODE<span>CREW</span>
            <br />
            <small>LOGIC PUZZLES</small>
          </div>
        </div>
        <ul className="nav-links">
          <li><a href="#hero">HOME</a></li>
          <li><a href="#languages">LANGUAGES</a></li>
          <li><a href="#ready">CONTACT</a></li>
        </ul>
        <div className="nav-btns">
          {getCurrentUserName() ? (
            <>
              <Link to="/dashboard" className="btn-ghost">DASHBOARD</Link>
              <button 
                className="btn-solid" 
                onClick={() => {
                  localStorage.removeItem("cc_current_user");
                  window.location.reload();
                }}
              >
                LOGOUT
              </button>
            </>
          ) : (
            <>
              <Link to="/auth" className="btn-ghost">LOGIN</Link>
              <Link to="/auth?signup=true" className="btn-solid">SIGN UP</Link>
            </>
          )}
        </div>
      </nav>

      <section id="hero">
        <div className="hero-content">
          <div className="hero-badge">🚀 SEASON 1 NOW LIVE</div>
          <h1 className="hero-title">
            <span className="highlight">CODE</span> YOUR WAY
            <br />
            THROUGH THE
            <br />
            <span className="danger">IMPOSTOR'S</span> MAZE
          </h1>
          <p className="hero-sub">Turn coding practice into competitive missions and level up daily.</p>
          <div className="hero-btns" style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center' }}>
            <Link to={getCurrentUserName() ? "/dashboard" : "/auth?signup=true"} className="btn-main">
              ▶ {getCurrentUserName() ? "GO TO MISSIONS" : "GET STARTED"}
            </Link>
            <a href="#languages" className="btn-main red">⚡ HOW IT WORKS</a>
          </div>
        </div>
      </section>

      <section id="languages">
        <div className="section-header">
          <span className="section-tag">◈ SELECT YOUR MISSION</span>
          <h2 className="section-title">CHOOSE YOUR PROGRAMMING LANGUAGE</h2>
          <p className="section-desc">Each language track contains 50+ logic puzzles across different sectors of the ship.</p>
        </div>
        
        <div className="filter-bar" style={{ display: 'flex', justifyContent: 'center', gap: '.8rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {["all", "beginner", "intermediate", "advanced", "web", "systems"].map((f) => (
            <button 
              key={f} 
              className={`filter-btn ${filter === f ? "active" : ""}`} 
              onClick={() => setFilter(f)}
              style={{
                padding: '.6rem 1.2rem',
                background: filter === f ? 'var(--cyan)' : 'transparent',
                border: '1px solid var(--cyan)',
                borderRadius: '8px',
                color: filter === f ? 'var(--bg)' : 'var(--cyan)',
                fontFamily: "'Press Start 2P'",
                fontSize: '.45rem',
                cursor: 'pointer'
              }}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {filtered.map((lang) => (
            <Link to={`/levels/${lang.slug}`} className="lang-card-link" key={lang.id} style={{ textDecoration: 'none' }}>
              <div className="lang-card" style={{ animationDelay: '0.1s', height: '100%' }}>
                <div className="card-thumb-bg" style={{ height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '14px 14px 0 0' }}>
                  <span style={{ fontSize: "4.5rem" }}>{lang.emoji}</span>
                </div>
                <div className="card-body" style={{ padding: '1.5rem', background: 'var(--card)', borderRadius: '0 0 14px 14px', border: '1px solid var(--border)', borderTop: 'none' }}>
                  <div className="card-lang" style={{ fontFamily: "'Press Start 2P'", fontSize: '.8rem', marginBottom: '.8rem', color: 'var(--white)' }}>{lang.name}</div>
                  <div className="card-desc" style={{ fontFamily: "'Share Tech Mono'", fontSize: '.85rem', color: 'var(--grey)', lineHeight: '1.6' }}>
                    Mission track for {lang.name} with puzzles, flashcards, and battles.
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="ready" style={{ padding: '8rem 0', textAlign: 'center' }}>
        <div className="ready-content">
          <h2 className="section-title">READY TO LEVEL UP?</h2>
          <p className="section-desc" style={{ marginBottom: '2.5rem' }}>Join 10,000+ crewmates already solving puzzles.</p>
          <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/auth?signup=true" className="btn-main">🚀 JOIN THE CREW</Link>
            <a href="#languages" className="btn-main red">📋 VIEW MISSIONS</a>
          </div>
        </div>
      </section>

      <footer style={{ background: 'var(--bg)', padding: '5rem 2rem', borderTop: '1px solid var(--border)' }}>
        <div className="footer-inner" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
          <div className="footer-brand">
            <div className="logo-text" style={{ marginBottom: '1.5rem' }}>CODE<span>CREW</span></div>
            <p style={{ fontFamily: "'Share Tech Mono'", color: 'var(--grey)', fontSize: '.9rem' }}>The ultimate space-themed coding platform for competitive logic puzzles.</p>
          </div>
          <div className="footer-col">
            <h4 style={{ fontFamily: "'Press Start 2P'", fontSize: '.5rem', color: 'var(--cyan)', marginBottom: '1.2rem' }}>NAVIGATION</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><Link to="/" style={{ color: 'var(--grey)', textDecoration: 'none', fontSize: '.9rem', fontFamily: "'Share Tech Mono'" }}>Home</Link></li>
              <li><a href="#languages" style={{ color: 'var(--grey)', textDecoration: 'none', fontSize: '.9rem', fontFamily: "'Share Tech Mono'" }}>Languages</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 style={{ fontFamily: "'Press Start 2P'", fontSize: '.5rem', color: 'var(--cyan)', marginBottom: '1.2rem' }}>LEGAL</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="#" style={{ color: 'var(--grey)', textDecoration: 'none', fontSize: '.9rem', fontFamily: "'Share Tech Mono'" }}>Terms</a></li>
              <li><a href="#" style={{ color: 'var(--grey)', textDecoration: 'none', fontSize: '.9rem', fontFamily: "'Share Tech Mono'" }}>Privacy</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
