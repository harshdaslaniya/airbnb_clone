import React from 'react';
import { listingData } from '../../data/listing';
import './HeroGallery.css';

export default function HeroGallery({ onOpenTour }) {
  const images = listingData.heroImages;

  return (
    <section className="_Zndiww" id="_Zndiww" aria-label="Photos of this place">
      <div className="_DPzomV" id="heroGrid">
        {images.slice(0, 5).map((img, idx) => (
          <button
            key={img.id}
            className="_toiEJx"
            type="button"
            aria-label={`${listingData.title} image ${idx + 1}`}
            onClick={() => onOpenTour({ roomId: img.roomId, tourIdx: img.tourIdx })}
          >
            <img
              src={img.src}
              alt={img.alt || ""}
              decoding="async"
              loading={idx === 0 ? "eager" : "lazy"}
            />
          </button>
        ))}
      </div>
      <button
        className="_ujAXFb"
        type="button"
        id="showAllPhotos"
        onClick={() => onOpenTour(null)}
      >
        <span className="_Ljuvbv">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }}>
            <path fillRule="evenodd" d="M3 11.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
          </svg>
        </span> Show all photos
      </button>
    </section>
  );
}
