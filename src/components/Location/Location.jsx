import React, { useState } from 'react';
import './Location.css';
import { location } from '../../data/listing';

export default function Location() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 1.6));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 0.8));
  };

  return (
    <section className="_WNEjqG" id="location">
      <h2 className="_XZmvOH">Where you’ll be</h2>
      <div className="_RzoDdP">
        {location.city || 'Candolim'}, {location.state || 'Goa'}, {location.country || 'India'}
      </div>
      <div className="_PxCiiz">
        <div 
          className="_pLIPHL" 
          style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.3s ease' }} 
        />
        <button className="_vPtpbJ" aria-label="Expand map">
          <span>
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', height: '18px', width: '18px' }}>
              <path d="M12 28L28 12M28 12V25M28 12H15M20 4L4 20M4 20V7M4 20H17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </button>
        <div className="_eBzTKK">
          <button aria-label="Zoom in" onClick={handleZoomIn}>
            <span className="ico">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', height: '16px', width: '16px', fill: 'currentColor' }}>
                <path d="M17 15V5h-2v10H5v2h10v10h2V17h10v-2H17z"/>
              </svg>
            </span>
          </button>
          <button aria-label="Zoom out" onClick={handleZoomOut}>
            <span className="ico">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', height: '16px', width: '16px', fill: 'currentColor' }}>
                <path d="M5 15h22v2H5z"/>
              </svg>
            </span>
          </button>
        </div>
        <div className="_DhBoQs">
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', height: '26px', width: '26px', fill: 'currentColor' }}>
            <path d="M16 0C9.373 0 4 5.373 4 12c0 8 12 20 12 20s12-12 12-20c0-6.627-5.373-12-12-12zm0 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/>
          </svg>
        </div>
      </div>
      <div className="_pYppLa">Exact location will be provided after booking.</div>
      <div className="_uNDbeR">Neighbourhood highlights</div>
      <div className="_wtMVZA">
        {location.description || 'Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions.'}
        {isExpanded && (
          <p style={{ marginTop: '12px' }}>
            The neighborhood is rich with vibrant beach shacks, famous restaurants like Fisherman's Wharf and Tuscany Gardens, and convenient convenience stores within walking distance.
          </p>
        )}
      </div>
      <button className="_yWwrkC" onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? 'Show less' : 'Show more'}
        <span className="_VUbbfz">
          <svg viewBox="0 0 18 18" style={{ display: 'block', height: '14px', width: '14px', fill: 'currentColor', transform: isExpanded ? 'rotate(-90deg)' : 'none', transition: 'transform 0.2s' }}>
            <path d="m4.29 1.71a1 1 0 1 1 1.42-1.41l8 8a1 1 0 0 1 0 1.41l-8 8a1 1 0 1 1 -1.42-1.41l7.29-7.29z" fillRule="evenodd"></path>
          </svg>
        </span>
      </button>
    </section>
  );
}
