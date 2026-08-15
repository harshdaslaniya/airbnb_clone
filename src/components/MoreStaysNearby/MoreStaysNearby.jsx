import React, { useState, useRef } from 'react';
import './MoreStaysNearby.css';

const staysData = [
  { id: 1, img: '/assets/images/similar/s7.jpeg', title: 'Beautiful Studio with a view to die for', rating: '4.91', price: '₹23,600' },
  { id: 2, img: '/assets/images/similar/s1.jpeg', title: 'NAQAB - 1bhk with private pool', rating: '4.95', price: '₹42,218' },
  { id: 3, img: '/assets/images/similar/s3.jpeg', title: 'Greentique Luxury Flat with plunge pool, Calangute', rating: '4.94', price: '₹44,506' },
  { id: 4, img: '/assets/images/similar/s4.jpeg', title: 'The Tropical Studio | 5 mins to Beach', rating: '4.96', price: '₹22,824' },
  { id: 5, img: '/assets/images/similar/s5.jpeg', title: 'Luxury Casa Bella 1BHK with plunge pool, Calangute', rating: '4.95', price: '₹39,942' },
  { id: 6, img: '/assets/images/similar/s6.jpeg', title: 'Kanso by Earthen Window | Jacuzzi | Terrace | Pool', rating: '5.0', price: '₹45,648' },
  { id: 7, img: '/assets/images/similar/s1.jpeg', title: 'Luxury Apt | Private Pool | 6 Mins from Beach', rating: '4.93', price: '₹48,786' },
  { id: 8, img: '/assets/images/similar/s4.jpeg', title: 'Serendipity Cottage - Calm Stay in Calangute-Baga.', rating: '4.92', price: '₹22,824' }
];

export default function MoreStaysNearby() {
  const [currentPage, setCurrentPage] = useState(1);
  const trackRef = useRef(null);

  const handleNext = () => {
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: trackRef.current.scrollWidth,
        behavior: 'smooth'
      });
      setCurrentPage(2);
    }
  };

  const handlePrev = () => {
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: 0,
        behavior: 'smooth'
      });
      setCurrentPage(1);
    }
  };

  const handleScroll = () => {
    if (trackRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
      if (scrollLeft > (scrollWidth - clientWidth) / 2) {
        setCurrentPage(2);
      } else {
        setCurrentPage(1);
      }
    }
  };

  return (
    <section className="_WNEjqGq">
      <div className="_cixxXf">
        <h2 className="_XZmvOHq">More stays nearby</h2>
        <div className="_FFRFIT">
          <span className="_klVRbI">{currentPage} / 2</span>
          <button
            className="_kxdode"
            id="simPrev"
            disabled={currentPage === 1}
            onClick={handlePrev}
            aria-label="Previous stays"
          >
            <span className="ico">
              <svg viewBox="0 0 32 32" style={{ display: 'block', height: '12px', width: '12px', fill: 'none', stroke: 'currentColor', strokeWidth: 4, strokeLinecap: 'round' }}>
                <path d="M20 28L8 16 20 4" />
              </svg>
            </span>
          </button>
          <button
            className="_kxdode"
            id="simNext"
            disabled={currentPage === 2}
            onClick={handleNext}
            aria-label="Next stays"
          >
            <span className="ico">
              <svg viewBox="0 0 32 32" style={{ display: 'block', height: '12px', width: '12px', fill: 'none', stroke: 'currentColor', strokeWidth: 4, strokeLinecap: 'round' }}>
                <path d="M12 4l12 12-12 12" />
              </svg>
            </span>
          </button>
        </div>
      </div>
      <div className="_duSenM" id="simTrack" ref={trackRef} onScroll={handleScroll}>
        {staysData.map((stay) => (

          <div className="_YyLznY" key={stay.id}>
            <img src={stay.img} alt={stay.title} />
            <div className="_JwWFHq">{stay.title}</div>
            <div className="p">
              {stay.price} &nbsp;
              <span className="star">
                <svg viewBox="0 0 32 32" style={{ display: 'inline-block', height: '100%', width: '100%', fill: 'currentColor' }}>
                  <path d="M16 2l4 9 10 1-7.5 6.5L25 29l-9-5-9 5 2.5-10.5L2 12l10-1z" />
                </svg>
              </span>
              {stay.rating}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
