import React, { useEffect } from 'react';
import { listingData, allTourImages } from '../../data/listing';
import './Modals.css';

export default function LightboxModal({ isOpen, imageIndex, onClose, onNavigate, onOpenGrid }) {
  const images = allTourImages.length > 0 ? allTourImages : listingData.heroImages;
  const currentIndex = imageIndex !== null && imageIndex >= 0 && imageIndex < images.length ? imageIndex : 0;
  const currentImg = images[currentIndex] || images[0];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (currentIndex < images.length - 1) onNavigate(currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) onNavigate(currentIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  return (
    <div
      className={`_zFbfbh ${isOpen ? '_PjnNJs' : ''}`}
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
    >
      <header className="_LWXeEY">
        <button
          className="_CscuGL _bNHEUfr"
          type="button"
          aria-label="Show all photos"
          id="lbGrid"
          onClick={onOpenGrid}
        >
          <span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }}>
              <path fillRule="evenodd" d="M3 11.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
            </svg>
          </span>
        </button>
        <div className="_QIemms" id="lbTitle">{currentImg ? currentImg.alt : listingData.title}</div>
        <div className="_lVGbrm">
          <span className="_iRDAKc" id="lbCounter">{currentIndex + 1} of {images.length}</span>
          <button
            className="lb-close _bNHEUfr"
            type="button"
            aria-label="Close"
            id="lbClose"
            onClick={onClose}
          >
            <span>
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', overflow: 'visible' }}>
                <path d="M6 6L26 26M26 6L6 26" />
              </svg>
            </span>
          </button>
        </div>
      </header>

      <button
        className="_KNOVTi _VTIXSd _bNHEUfr"
        type="button"
        aria-label="Previous"
        id="lbPrev"
        disabled={currentIndex === 0}
        onClick={() => onNavigate(currentIndex - 1)}
      >
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round', overflow: 'visible' }}>
            <path d="M20 28 8.7 16.7a1 1 0 0 1 0-1.4L20 4" />
          </svg>
        </span>
      </button>

      <div className="_VPKRNC" id="lbStage">
        <img
          key={currentIndex}
          className="_SSnzPz"
          src={currentImg.src}
          alt={currentImg.alt || listingData.title}
        />
      </div>

      <button
        className="_KNOVTi _VkQoEV _bNHEUfr"
        type="button"
        aria-label="Next"
        id="lbNext"
        disabled={currentIndex === images.length - 1}
        onClick={() => onNavigate(currentIndex + 1)}
      >
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round', overflow: 'visible' }}>
            <path d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28" />
          </svg>
        </span>
      </button>
    </div>
  );
}
