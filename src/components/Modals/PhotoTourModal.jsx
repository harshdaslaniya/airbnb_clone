import React, { useEffect, useRef } from 'react';
import { listingData } from '../../data/listing';
import './Modals.css';

export default function PhotoTourModal({ isOpen, onClose, onSelectImage, onShowToast, initialRoomId, initialImageIdx }) {
  const tourScrollRef = useRef(null);
  const photoTour = listingData.photoTour;

  
  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('_lb-open');
    } else {
      document.documentElement.classList.remove('_lb-open');
    }
    return () => {
      document.documentElement.classList.remove('_lb-open');
    };
  }, [isOpen]);
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isOpen && e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Handle initial scroll positioning when opening via Hero image click
  useEffect(() => {
    if (isOpen && tourScrollRef.current) {
      if (initialRoomId) {
        setTimeout(() => {
          const targetEl = document.getElementById(initialRoomId);
          const scrollContainer = tourScrollRef.current;
          if (targetEl && scrollContainer) {
            // Calculated dynamic DOM offset: targetEl.offsetTop - 112px aligns section header 24px below container top
            const targetTop = targetEl.offsetTop - 112;
            scrollContainer.scrollTo({
              top: targetTop,
              behavior: 'instant'
            });
          }
        }, 15);
      } else {
        tourScrollRef.current.scrollTop = 0;
      }
    }
  }, [isOpen, initialRoomId, initialImageIdx]);

  const handleCategoryClick = (roomId) => {
    const targetEl = document.getElementById(roomId);
    const scrollContainer = tourScrollRef.current;
    if (targetEl && scrollContainer) {
      const topPos = targetEl.offsetTop - 112;
      scrollContainer.scrollTo({
        top: topPos,
        behavior: 'smooth'
      });
    }
  };

  const handleShare = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
    } catch (e) {}
    if (onShowToast) {
      onShowToast("Share options");
    }
  };

  return (
    <div 
      className={`_KpcKWX ${isOpen ? '_PjnNJs' : ''}`} 
      id="_KpcKWX" 
      role="dialog" 
      aria-modal="true" 
      aria-label="Photo tour"
    >
      <header className="_TCWfOg" id="tourBar">
        <button 
          className="_ffpbhP _bNHEUf" 
          type="button" 
          aria-label="Back" 
          id="tourBack"
          onClick={onClose}
        >
          <span>
            <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
              <path d="M20 28 8.7 16.7a1 1 0 0 1 0-1.4L20 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
        <h2 className="_usJUoS">Photo tour</h2>
        <div className="_bLFgMg">
          <button 
            className="_bNHEUf" 
            type="button" 
            aria-label="Share"
            onClick={handleShare}
          >
            <span>
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
                <path d="m27 18v9c0 1.1046-.8954 2-2 2h-18c-1.10457 0-2-.8954-2-2v-9m11-15v21m-10-11 9.2929-9.29289c.3905-.39053 1.0237-.39053 1.4142 0l9.2929 9.29289" fill="none" />
              </svg>
            </span>
          </button>
          <button 
            className="_bNHEUf" 
            type="button" 
            aria-label="Save"
          >
            <span>
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
                <path d="m15.9998 28.6668c7.1667-4.8847 14.3334-10.8844 14.3334-18.1088 0-1.84951-.6993-3.69794-2.0988-5.10877-1.3996-1.4098-3.2332-2.11573-5.0679-2.11573-1.8336 0-3.6683.70593-5.0668 2.11573l-2.0999 2.11677-2.0988-2.11677c-1.3995-1.4098-3.2332-2.11573-5.06783-2.11573-1.83364 0-3.66831.70593-5.06683 2.11573-1.39955 1.41083-2.09984 3.25926-2.09984 5.10877 0 7.2244 7.16667 13.2241 14.3333 18.1088z" />
              </svg>
            </span>
          </button>
        </div>
      </header>

      <div className="_EpiBQR" id="tourScroll" ref={tourScrollRef}>
        <div className="_hKlfpJ">
          <nav className="_tHVclZ" id="tourNav" aria-label="Photo categories">
            {photoTour.categories.map((cat) => (
              <button 
                key={cat.id}
                className="_gKVFNL" 
                type="button" 
                aria-label={cat.label} 
                onClick={() => handleCategoryClick(cat.id)}
              >
                <img loading="lazy" alt="" src={cat.thumb} />
                <span className="_tAbhrWe">{cat.label}</span>
              </button>
            ))}
          </nav>

          <div className="tour-rooms" id="tourRooms">
            {photoTour.rooms.map((room) => (
              <section className="_AWcqip" id={room.id} key={room.id}>
                <div className="_yZYwUW">
                  <div className="_AnkvRF">{room.title}</div>
                  {room.subtext && <div className="_hvJgUS">{room.subtext}</div>}
                </div>
                <div className="_MbzoEk">
                  {room.layout.map((group, groupIdx) => (
                    <div 
                      key={groupIdx} 
                      className={`_wdcjGJ ${group.type === 'single' ? '_vmCONz' : '_DLVRjk'}`}
                    >
                      {group.images.map((img) => (
                        <button
                          key={img.idx}
                          className="_GXrMIo"
                          type="button"
                          data-idx={img.idx}
                          aria-label={`${listingData.title} image ${img.idx + 1}`}
                          onClick={() => onSelectImage(img.idx)}
                        >
                          <img loading="lazy" alt={img.alt} src={img.src} />
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
