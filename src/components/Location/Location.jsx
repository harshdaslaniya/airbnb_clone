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
        <button className="_vPtpbJ" aria-label="Search">
          <span style={{ width: '16px', height: '16px' }}>
            <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
              <circle cx="14" cy="14" r="9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></circle>
              <path d="M21 21l7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </span>
        </button>
        <div className="_eBzTKK">
          <button aria-label="Zoom in" onClick={handleZoomIn}>
            <span className="ico">
              <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
                <path d="M16 6v20M6 16h20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </span>
          </button>
          <button aria-label="Zoom out" onClick={handleZoomOut}>
            <span className="ico">
              <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
                <path d="M6 16h20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </span>
          </button>
        </div>
        <div className="_DhBoQs">
          <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
            <path d="M6 29h20M9 29V15l7-6 7 6v14M13 29v-7h6v7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </div>
      </div>
      <div className="_pYppLa">
        {location.exactLocationNotice || 'Exact location will be provided after booking.'}
      </div>
      <div className="_uNDbeR">
        {location.neighbourhoodTitle || 'Neighbourhood highlights'}
      </div>
      <div className="_wtMVZA">
        {location.neighbourhoodDescription || 'Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions.'}
        {isExpanded && (
          <p style={{ marginTop: '12px' }}>
            The neighborhood is rich with vibrant beach shacks, famous restaurants like Fisherman's Wharf and Tuscany Gardens, and convenient convenience stores within walking distance.
          </p>
        )}
      </div>
      <button className="_yWwrkC" style={{ marginTop: '18px' }} onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? 'Show less' : 'Show more'}
        <span className="_VUbbfzo">
          <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor', transform: isExpanded ? 'rotate(-90deg)' : 'none', transition: 'transform 0.2s' }}>
            <path d="m4.29 1.71a1 1 0 1 1 1.42-1.41l8 8a1 1 0 0 1 0 1.41l-8 8a1 1 0 1 1 -1.42-1.41l7.29-7.29z" fillRule="evenodd"></path>
          </svg>
        </span>
      </button>
    </section>
  );
}
