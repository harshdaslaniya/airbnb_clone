import React from 'react';
import './ThingsToKnow.css';

export default function ThingsToKnow() {
  const handleLinkClick = (e) => {
    e.preventDefault();
  };

  return (
    <section className="_WNEjqG" id="policies">
      <h2 className="_XZmvOH">Things to know</h2>
      <div className="_qYvLOs">
        <div className="_BTCYex">
          <div className="ico">
            <svg viewBox="0 0 32 32" style={{ display: 'block', height: '24px', width: '24px', fill: 'currentColor' }}>
              <path d="M16 2a14 14 0 1 0 14 14A14.016 14.016 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12.013 12.013 0 0 1-12 12zm1-13H9v-2h6V7h2z"/>
            </svg>
          </div>
          <div className="_JwWFHq">House rules</div>
          <p>Check-in after 2:00 pm</p>
          <p>Checkout before 11:00 am</p>
          <p>3 guests maximum</p>
          <a className="_pKwVzP" href="#" onClick={handleLinkClick}>Learn more</a>
        </div>

        <div className="_BTCYex">
          <div className="ico">
            <svg viewBox="0 0 32 32" style={{ display: 'block', height: '24px', width: '24px', fill: 'currentColor' }}>
              <path d="M16 2a12 12 0 0 0-12 12c0 8.5 10.3 15.4 11.4 16.1a1 1 0 0 0 1.2 0C17.7 29.4 28 22.5 28 14A12 12 0 0 0 16 2zm0 18a6 6 0 1 1 6-6 6.007 6.007 0 0 1-6 6z"/>
            </svg>
          </div>
          <div className="_JwWFHq">Safety & property</div>
          <p>Carbon monoxide alarm not reported</p>
          <p>Smoke alarm not reported</p>
          <p>Exterior security cameras on property</p>
          <a className="_pKwVzP" href="#" onClick={handleLinkClick}>Learn more</a>
        </div>

        <div className="_BTCYex">
          <div className="ico">
            <svg viewBox="0 0 32 32" style={{ display: 'block', height: '24px', width: '24px', fill: 'currentColor' }}>
              <path d="M28 4H4a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM4 8h24v4H4zm0 18V14h24v12z"/>
            </svg>
          </div>
          <div className="_JwWFHq">Cancellation policy</div>
          <p>Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.</p>
          <p>Review this host’s full policy for details.</p>
          <a className="_pKwVzP" href="#" onClick={handleLinkClick}>Learn more</a>
        </div>
      </div>
    </section>
  );
}
