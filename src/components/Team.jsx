import React, { useEffect, useRef, useState } from 'react';

// Import team member photos
import felicianoPhoto from '../assets/images/team/sir-feli1 (1).png';
import errenPhoto from '../assets/images/team/sir-erren1.png';
import jorielynPhoto from '../assets/images/team/maam-jorie1.png';
import shameaPhoto from '../assets/images/team/maam-shamea1.png';
import aljonPhoto from '../assets/images/team/sir-aljon1.png';
import williamPhoto from '../assets/images/team/mami-liam.png';
import philipPhoto from '../assets/images/team/mami-philip1.png';

const Team = () => {
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const [offset, setOffset] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [autoPaused, setAutoPaused] = useState(false);
  const [hintHidden, setHintHidden] = useState(false);
  
  const dragStartRef = useRef(0);
  const dragOffsetRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTRef = useRef(0);

  const teamMembers = [
    {
      name: 'Feliciano C. Ramos Jr.',
      role: 'Division Head',
      position: 'ICT-Officer in Charge',
      photo: felicianoPhoto
    },
    {
      name: 'Erren Jason Valdez',
      role: 'Staff',
      position: 'System Development & Data Management Unit',
      photo: errenPhoto
    },
    {
      name: 'Jorielyn Cucio',
      role: 'Staff',
      position: 'Research, Innovation & Digital Information Unit',
      photo: jorielynPhoto
    },
    {
      name: 'Shamea U. Baniquet',
      role: 'Staff',
      position: 'Administrative Support & Capacity Building Unit',
      photo: shameaPhoto
    },
    {
      name: 'Justin Kurt Fajardo',
      role: 'Staff',
      position: 'System Development & Data Management Unit',
      photo: null
    },
    {
      name: 'Aljon Dela Cruz',
      role: 'Staff',
      position: 'Digital Creative Service Unit',
      photo: aljonPhoto
    },
    {
      name: 'Carl Kenneth Sagnip',
      role: 'Staff',
      position: 'System Development & Data Management Unit',
      photo: null
    },
    {
      name: 'William Tugawin',
      role: 'Staff',
      position: 'Research, Innovation & Digital Information Unit',
      photo: williamPhoto
    },
    {
      name: 'Philip Manlapaz',
      role: 'Staff',
      position: 'Research, Innovation & Digital Information Unit',
      photo: philipPhoto
    },
    {
      name: 'Rischell Brinquez',
      role: 'Staff',
      position: 'System Development & Data Management Unit',
      photo: null
    },
    {
      name: 'Carl James Gose',
      role: 'Staff',
      position: 'System Development & Data Management Unit',
      photo: null
    },
    {
      name: 'Rosendo Lamson Jr.',
      role: 'Staff',
      position: 'System Development & Data Management Unit',
      photo: null
    },
    {
      name: 'Monikko Angelo De Castro',
      role: 'Staff',
      position: 'System Development & Data Management Unit',
      photo: null
    }
  ];

  const getSetWidth = () => {
    if (!trackRef.current) return 0;
    const cards = trackRef.current.querySelectorAll('.team-member-card');
    return Array.from(cards).slice(0, teamMembers.length).reduce((sum, card) => sum + card.offsetWidth + 16, 0);
  };

  const wrap = (currentOffset) => {
    const sw = getSetWidth();
    if (!sw) return currentOffset;
    let newOffset = currentOffset;
    while (newOffset >= sw) newOffset -= sw;
    while (newOffset < 0) newOffset += sw;
    return newOffset;
  };

  const nudge = (direction) => {
    setVelocity(0);
    const cardWidth = trackRef.current?.querySelector('.team-member-card')?.offsetWidth || 300;
    setOffset(prev => wrap(prev + direction * (cardWidth + 16)));
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragStartRef.current = e.clientX;
    dragOffsetRef.current = offset;
    lastXRef.current = e.clientX;
    lastTRef.current = performance.now();
    setVelocity(0);
    setAutoPaused(true);
    setHintHidden(true);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const now = performance.now();
    const dt = now - lastTRef.current || 1;
    const newVelocity = -(e.clientX - lastXRef.current) / dt * 16;
    setVelocity(newVelocity);
    setOffset(wrap(dragOffsetRef.current - (e.clientX - dragStartRef.current)));
    lastXRef.current = e.clientX;
    lastTRef.current = now;
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setAutoPaused(false);
  };

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    setIsDragging(true);
    dragStartRef.current = touch.clientX;
    dragOffsetRef.current = offset;
    lastXRef.current = touch.clientX;
    lastTRef.current = performance.now();
    setVelocity(0);
    setAutoPaused(true);
    setHintHidden(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const now = performance.now();
    const dt = now - lastTRef.current || 1;
    const newVelocity = -(touch.clientX - lastXRef.current) / dt * 16;
    setVelocity(newVelocity);
    setOffset(wrap(dragOffsetRef.current - (touch.clientX - dragStartRef.current)));
    lastXRef.current = touch.clientX;
    lastTRef.current = now;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setAutoPaused(false);
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, offset]);

  useEffect(() => {
    const FRICTION = 0.88;
    const MIN_V = 0.05;
    
    const animate = () => {
      if (!isDragging) {
        if (Math.abs(velocity) > MIN_V) {
          setOffset(prev => wrap(prev + velocity));
          setVelocity(prev => prev * FRICTION);
        } else {
          setVelocity(0);
          if (!autoPaused) {
            setOffset(prev => wrap(prev + 0.6));
          }
        }
      }
    };

    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [velocity, isDragging, autoPaused, offset]);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${offset}px)`;
    }
  }, [offset]);

  return (
    <>
      <div className="section-label">
        <div className="sl-bar"></div>
        <span className="sl-text">Our Team</span>
        <span className="sl-sub">ICT Personnel</span>
      </div>

      <div className="team-carousel-wrapper">
        <button 
          className="carousel-btn prev" 
          onClick={() => nudge(-1)}
          aria-label="Previous"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        
        <div 
          ref={containerRef}
          className={`team-carousel-track-container ${isDragging ? 'is-dragging' : ''}`}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => !isDragging && setAutoPaused(true)}
          onMouseLeave={() => !isDragging && setAutoPaused(false)}
        >
          <div ref={trackRef} className="team-carousel-track">
            {/* Original cards */}
            {teamMembers.map((member, index) => (
              <div key={`orig-${index}`} className="team-member-card">
                <div className="tm-photo">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} />
                  ) : (
                    <div className="tm-photo-placeholder">
                      <i className="fa-solid fa-user"></i>
                      <span>Photo</span>
                    </div>
                  )}
                </div>
                <div className="tm-accent-bar"></div>
                <div className="tm-info">
                  <span className="tm-role-badge">{member.role}</span>
                  <div className="tm-name">{member.name}</div>
                  <div className="tm-position">{member.position}</div>
                </div>
              </div>
            ))}
            {/* Cloned cards for infinite scroll */}
            {teamMembers.map((member, index) => (
              <div key={`clone-${index}`} className="team-member-card">
                <div className="tm-photo">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} />
                  ) : (
                    <div className="tm-photo-placeholder">
                      <i className="fa-solid fa-user"></i>
                      <span>Photo</span>
                    </div>
                  )}
                </div>
                <div className="tm-accent-bar"></div>
                <div className="tm-info">
                  <span className="tm-role-badge">{member.role}</span>
                  <div className="tm-name">{member.name}</div>
                  <div className="tm-position">{member.position}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <button 
          className="carousel-btn next" 
          onClick={() => nudge(1)}
          aria-label="Next"
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>

        <div className={`carousel-drag-hint ${hintHidden ? 'hidden' : ''}`}>
          <i className="fa-solid fa-arrows-left-right"></i>
          Drag or swipe to scroll
        </div>
      </div>
    </>
  );
};

export default Team;
