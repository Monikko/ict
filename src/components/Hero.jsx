import React from 'react';
import ictLogo from '../../ict-logo-xmas.png';

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-grid"></div>
      <div className="hero-slash"></div>
      <div className="hero-slash hero-slash-2"></div>
      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-label">
            <div className="hero-label-line"></div>
            <span className="hero-label-text">City Gov't of Palayan · ICT Division</span>
            <div className="hero-label-line"></div>
          </div>
          <h1>
            <span className="hero-word">
              <span className="hero-initial" style={{ color: '#044796' }}>I</span>
              <span className="hero-rest">nformation &amp;</span>
            </span>
            <span className="hero-word">
              <span className="hero-initial" style={{ color: '#febe01' }}>C</span>
              <span className="hero-rest">ommunications</span>
            </span>
            <span className="hero-word">
              <span className="hero-initial" style={{ color: '#cf0202' }}>T</span>
              <span className="hero-rest">echnology</span>
            </span>
            <span className="hero-word hero-rest">Division</span>
          </h1>
          <p className="hero-desc">
            Delivering digital government services, connectivity infrastructure, and
            ICT-enabled governance to the citizens of Palayan City.
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-num">2026</div>
              <div className="hero-stat-label">2024 / Active</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">LGU</div>
              <div className="hero-stat-label">Government Unit</div>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-logo-frame">
            <div className="hero-logo-inner">
              <img 
                src={ictLogo}
                alt="Palayan City ICT Division Logo"
              />
            </div>
            <div className="hero-logo-corner hero-logo-corner-tl"></div>
            <div className="hero-logo-corner hero-logo-corner-tr"></div>
            <div className="hero-logo-corner hero-logo-corner-bl"></div>
            <div className="hero-logo-corner hero-logo-corner-br"></div>
          </div>
          <div className="hero-tagline">#MakingEverythingBetter</div>
        </div>
      </div>
      <div className="hero-bottom-bar">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,48 L0,24 L1440,0 L1440,48 Z" fill="#f4f6fb"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
