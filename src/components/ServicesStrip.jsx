import React from 'react';

const ServicesStrip = () => {
  return (
    <div className="services-strip">
      <div className="services-strip-inner">
        <div className="strip-stat">
          <div className="strip-stat-divider"></div>
          <div>
            <div className="strip-stat-num">ICT</div>
            <div className="strip-stat-label">Digital Services</div>
          </div>
        </div>
        <div className="strip-item">
          <div className="strip-icon">
            <i className="fa-solid fa-database"></i>
          </div>
          <div>
            <div className="strip-text-title">Data Management</div>
            <div className="strip-text-sub">Secure gov't records</div>
          </div>
        </div>
        <div className="strip-item">
          <div className="strip-icon">
            <i className="fa-solid fa-laptop-code"></i>
          </div>
          <div>
            <div className="strip-text-title">Digital Training</div>
            <div className="strip-text-sub">Capacity building</div>
          </div>
        </div>
        <div className="strip-item">
          <div className="strip-icon">
            <i className="fa-solid fa-tower-broadcast"></i>
          </div>
          <div>
            <div className="strip-text-title">E-Governance</div>
            <div className="strip-text-sub">Online public services</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesStrip;
