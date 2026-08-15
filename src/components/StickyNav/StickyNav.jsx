import React, { useState, useEffect } from 'react';
import './StickyNav.css';

export default function StickyNav({ onShowToast }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('photos');

  const handleReserve = () => {
    if (onShowToast) {
      onShowToast("You won't be charged yet");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('heroGrid');
      if (hero) {
        const rect = hero.getBoundingClientRect();
        // Show sticky nav when hero grid scrolls out of view (its bottom goes above viewport top)
        if (rect.bottom < 45) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      }

      // Check which section is active
      const sections = ['photos', 'amenities', 'reviews', 'location'];
      let currentActive = 'photos';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // if the section is above the middle of the viewport
          if (rect.top <= window.innerHeight / 2) {
            currentActive = id;
          }
        }
      }
      setActiveTab(currentActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      // Calculate offset considering sticky nav height (66.8px)
      const y = el.getBoundingClientRect().top + window.scrollY - 66.8;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className={`_JXzroy ${isVisible ? '_fTQmRt' : ''}`} id="_JXzroy" aria-hidden={!isVisible}>
      <div className="_Zudfyi">
        <nav className="_hCwPJL" aria-label="Listing sections">
          <a
            href="#photos"
            data-target="photos"
            className={activeTab === 'photos' ? '_KOWlKT' : ''}
            onClick={(e) => handleNavClick(e, 'photos')}
          >
            Photos
          </a>
          <a
            href="#amenities"
            data-target="amenities"
            className={activeTab === 'amenities' ? '_KOWlKT' : ''}
            onClick={(e) => handleNavClick(e, 'amenities')}
          >
            Amenities
          </a>
          <a
            href="#reviews"
            data-target="reviews"
            className={activeTab === 'reviews' ? '_KOWlKT' : ''}
            onClick={(e) => handleNavClick(e, 'reviews')}
          >
            Reviews
          </a>
          <a
            href="#location"
            data-target="location"
            className={activeTab === 'location' ? '_KOWlKT' : ''}
            onClick={(e) => handleNavClick(e, 'location')}
          >
            Location
          </a>
        </nav>
        <div className="_YRQCMM">
          <div className="_KQgxsf">
            <div>
              <span className="_aykCAY">₹28,499</span>{' '}
              <span className="_FVmwas">for 5 nights</span>
            </div>
            <div className="_CBhLfH">
              <span className="_QdaeUh" aria-hidden="true"></span> 4.95 ·{' '}
              <span className="sn-reviews">19 reviews</span>
            </div>
          </div>
          <button className="_NhmiWB _jCniyC" type="button" onClick={handleReserve}>
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
}
