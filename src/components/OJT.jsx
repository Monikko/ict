import React, { useState } from 'react';

const OJT = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBatches, setShowBatches] = useState(false);
  const [activeYear, setActiveYear] = useState('2024');

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setShowBatches(false);
    }
  };

  const viewBatches = () => {
    setShowBatches(true);
  };

  const backToOverview = () => {
    setShowBatches(false);
  };

  return (
    <div className="ojt-section">
      <button 
        className={`ojt-dropdown-toggle ${isOpen ? 'open' : ''}`}
        onClick={toggleDropdown}
        aria-expanded={isOpen}
      >
        <div className="sl-bar"></div>
        <div className="ojt-toggle-inner">
          <span className="ojt-toggle-label">OJT Trainees</span>
          <span className="ojt-toggle-badge">Training Program</span>
          <div className="ojt-toggle-arrow">
            <i className="fa-solid fa-chevron-down"></i>
          </div>
        </div>
      </button>

      <div className={`ojt-dropdown-container ${isOpen ? 'open' : ''}`}>
        {/* Intro Section */}
        <div 
          className="ojt-intro" 
          style={{ display: showBatches ? 'none' : 'flex' }}
        >
          <div className="ojt-intro-slash"></div>
          <div className="ojt-intro-slash ojt-intro-slash2"></div>
          <div className="ojt-intro-glow"></div>
          
          <div className="ojt-intro-left">
            <div className="ojt-intro-eyebrow">
              <div className="ojt-intro-eyebrow-line"></div>
              <span className="ojt-intro-eyebrow-text">Internship Program</span>
            </div>
            <h3 className="ojt-intro-title">
              ON-THE-JOB<br />
              <em>TRAINING</em>
            </h3>
            <div className="ojt-intro-divider"></div>
            <div className="ojt-intro-body">
              The ICT Division welcomes <strong>college students</strong> for hands-on 
              experience in digital government services, system development, and technical support.
            </div>
            <div className="ojt-intro-stats">
              <div className="ojt-intro-stat">
                <div className="ojt-intro-stat-num">50+</div>
                <div className="ojt-intro-stat-lbl">Trainees</div>
              </div>
              <div className="ojt-intro-stat">
                <div className="ojt-intro-stat-num">3</div>
                <div className="ojt-intro-stat-lbl">Batches</div>
              </div>
              <div className="ojt-intro-stat">
                <div className="ojt-intro-stat-num">2024</div>
                <div className="ojt-intro-stat-lbl">Latest</div>
              </div>
            </div>
            <button className="ojt-intro-cta" onClick={viewBatches}>
              View Past Batches <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>

          <div className="ojt-intro-right">
            <div className="ojt-timeline">
              <div className="ojt-tl-item">
                <div className="ojt-tl-dot"></div>
                <div className="ojt-tl-year-col">
                  <div className="ojt-tl-year">2024</div>
                  <div className="ojt-tl-chip">Latest</div>
                </div>
                <div className="ojt-tl-text">
                  <strong>Batch 3</strong>
                  Most recent group of trainees
                </div>
              </div>
              <div className="ojt-tl-item">
                <div className="ojt-tl-dot"></div>
                <div className="ojt-tl-year-col">
                  <div className="ojt-tl-year">2023</div>
                  <div className="ojt-tl-chip">Complete</div>
                </div>
                <div className="ojt-tl-text">
                  <strong>Batch 2</strong>
                  Second wave of interns
                </div>
              </div>
              <div className="ojt-tl-item">
                <div className="ojt-tl-dot"></div>
                <div className="ojt-tl-year-col">
                  <div className="ojt-tl-year">2022</div>
                  <div className="ojt-tl-chip">Complete</div>
                </div>
                <div className="ojt-tl-text">
                  <strong>Batch 1</strong>
                  Inaugural training program
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Batches Section */}
        <div className={`ojt-batches-wrap ${showBatches ? 'visible' : ''}`}>
          <button className="ojt-back-btn" onClick={backToOverview}>
            <i className="fa-solid fa-arrow-left"></i> Back to Overview
          </button>

          <div className="ojt-year-tabs">
            <button 
              className={`ojt-year-tab ${activeYear === '2024' ? 'active' : ''}`}
              onClick={() => setActiveYear('2024')}
              data-year="2024"
              aria-selected={activeYear === '2024'}
            >
              2024
            </button>
            <button 
              className={`ojt-year-tab ${activeYear === '2023' ? 'active' : ''}`}
              onClick={() => setActiveYear('2023')}
              data-year="2023"
              aria-selected={activeYear === '2023'}
            >
              2023
            </button>
            <button 
              className={`ojt-year-tab ${activeYear === '2022' ? 'active' : ''}`}
              onClick={() => setActiveYear('2022')}
              data-year="2022"
              aria-selected={activeYear === '2022'}
            >
              2022
            </button>
          </div>

          {/* Year Panels */}
          <div className={`ojt-year-panel ${activeYear === '2024' ? 'active' : ''}`}>
            <div className="ojt-year-header">
              <div className="ojt-year-num">2024</div>
              <div className="ojt-year-divider"></div>
              <div className="ojt-year-meta">
                <div className="ojt-year-meta-title">Batch 3</div>
                <div className="ojt-year-meta-sub">Latest Cohort</div>
              </div>
            </div>
            <div className="ojt-group-photo-wrap">
              <div className="ojt-group-placeholder">
                <i className="fa-solid fa-users"></i>
                <div className="ojt-group-placeholder-text">
                  <strong>Group Photo</strong>
                  2024 OJT Batch<br />Coming Soon
                </div>
              </div>
            </div>
          </div>

          <div className={`ojt-year-panel ${activeYear === '2023' ? 'active' : ''}`}>
            <div className="ojt-year-header">
              <div className="ojt-year-num">2023</div>
              <div className="ojt-year-divider"></div>
              <div className="ojt-year-meta">
                <div className="ojt-year-meta-title">Batch 2</div>
                <div className="ojt-year-meta-sub">Second Cohort</div>
              </div>
            </div>
            <div className="ojt-group-photo-wrap">
              <div className="ojt-group-placeholder">
                <i className="fa-solid fa-users"></i>
                <div className="ojt-group-placeholder-text">
                  <strong>Group Photo</strong>
                  2023 OJT Batch<br />Coming Soon
                </div>
              </div>
            </div>
          </div>

          <div className={`ojt-year-panel ${activeYear === '2022' ? 'active' : ''}`}>
            <div className="ojt-year-header">
              <div className="ojt-year-num">2022</div>
              <div className="ojt-year-divider"></div>
              <div className="ojt-year-meta">
                <div className="ojt-year-meta-title">Batch 1</div>
                <div className="ojt-year-meta-sub">Inaugural Cohort</div>
              </div>
            </div>
            <div className="ojt-group-photo-wrap">
              <div className="ojt-group-placeholder">
                <i className="fa-solid fa-users"></i>
                <div className="ojt-group-placeholder-text">
                  <strong>Group Photo</strong>
                  2022 OJT Batch<br />Coming Soon
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OJT;
