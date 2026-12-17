import React from 'react';
import ictLogo from '../../ict-logo-xmas.png';

const Mandate = () => {
  return (
    <>
      <div className="section-label">
        <div className="sl-bar"></div>
        <span className="sl-text">Our Mandate</span>
        <span className="sl-sub">Division Profile</span>
      </div>

      <div className="mandate-grid">
        <div className="mandate-panel">
          <div className="mp-badge">
            <i className="fa-solid fa-building-columns"></i> ICT Division · Palayan City
          </div>
          <h2 className="mp-title">
            Palayan City<br />
            <span style={{ color: '#044796' }}>I</span>
            <span style={{ color: '#febe01' }}>C</span>
            <span style={{ color: '#cf0202' }}>T</span> Division
          </h2>
          <div className="mp-divider"></div>
          <p className="mp-tagline">
            "Empowering public service through technology, connectivity, and digital innovation."
          </p>
          <div className="mp-rows">
            <div className="mp-row">
              <div className="mp-row-icon">
                <i className="fa-solid fa-bullseye"></i>
              </div>
              <div>
                <div className="mp-row-label">Mission</div>
                <div className="mp-row-text">
                  To provide efficient, reliable, and innovative ICT services to support 
                  transparent and responsive local governance.
                </div>
              </div>
            </div>
            <div className="mp-row">
              <div className="mp-row-icon">
                <i className="fa-solid fa-eye"></i>
              </div>
              <div>
                <div className="mp-row-label">Vision</div>
                <div className="mp-row-text">
                  A digitally empowered Palayan City where technology bridges citizens and government
                  for a smarter, more connected community.
                </div>
              </div>
            </div>
            <div className="mp-row">
              <div className="mp-row-icon">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div>
                <div className="mp-row-label">Location</div>
                <div className="mp-row-text">
                  2F, City Hall Complex, Maharlika Highway, Palayan City, Nueva Ecija
                </div>
              </div>
            </div>
            <div className="mp-row">
              <div className="mp-row-icon">
                <i className="fa-solid fa-phone"></i>
              </div>
              <div>
                <div className="mp-row-label">Contact</div>
                <div className="mp-row-text">
                  Office: 08-98008-4283
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mandate-logo-card">
          <div className="mlc-logo-wrap">
            <img 
              src={ictLogo}
              alt="ICT Logo"
            />
          </div>
          <div className="mlc-id">
            <div className="mlc-id-row">
              <span className="mlc-id-key">Unit</span>
              <span className="mlc-id-val">ICT Division</span>
            </div>
            <div className="mlc-id-row">
              <span className="mlc-id-key">LGU</span>
              <span className="mlc-id-val">City of Palayan</span>
            </div>
            <div className="mlc-id-row">
              <span className="mlc-id-key">Province</span>
              <span className="mlc-id-val">Nueva Ecija</span>
            </div>
            <div className="mlc-id-row">
              <span className="mlc-id-key">Region</span>
              <span className="mlc-id-val">Region III - C. Luzon</span>
            </div>
          </div>
          <div className="mlc-status">
            <div className="mlc-status-dot"></div>
            <span className="mlc-status-text">Division Operational</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Mandate;
