import React from "react";

export default function CertificateModal({ language, user, onClose }) {
  return (
    <div className="overlay open" style={{ zIndex: 600 }} onClick={onClose}>
      <div className="cert-modal-content" onClick={e => e.stopPropagation()}>
         <div className="cert-modal-header">
            <button className="cert-modal-close" onClick={onClose}>×</button>
         </div>
         <div className="cert-design">
            <div className="cert-border">
               <div className="cert-inner-border">
                  <div className="cert-logo">CODE<span>CREW</span></div>
                  <div className="cert-title">CERTIFICATE OF EXCELLENCE</div>
                  <p className="cert-subtitle">This is to certify that</p>
                  <div className="cert-user-name">{user.username.toUpperCase()}</div>
                  <p className="cert-text">Has successfully completed all 50 missions in the</p>
                  <div className="cert-lang-track">{language.toUpperCase()} EXPERT TRACK</div>
                  <p className="cert-date">{new Date().toLocaleDateString()}</p>
                  
                  <div className="cert-footer">
                     <div className="cert-signature">
                        <div className="sig-line"></div>
                        <div className="sig-name">CAPTAIN LOGIC</div>
                        <div className="sig-title">Mission Director</div>
                     </div>
                     <div className="cert-seal">🏆</div>
                  </div>
               </div>
            </div>
         </div>
         <button className="btn-p cert-download-btn" onClick={() => window.print()}>PRINT CERTIFICATE</button>
      </div>
    </div>
  );
}
