import React from 'react';
import './HostProfile.css';

export default function HostProfile({ onShowToast }) {
  const handleMessageHost = () => {
    if (onShowToast) {
      onShowToast('Messaging feature is available after signing in.');
    }
  };

  return (
    <section className="_WNEjqG" id="host">
      <h2 className="_XZmvOH">Meet your host</h2>
      <div className="_UiBrsI">
        <div>
          <div className="_jdcHSj">
            <div className="_FtSmek">
              <div className="_ynznJE">
                <img src="/assets/images/avatars/host.jpeg" alt="Mirashya Homes" />
                <span className="_LRcFYN" aria-label="Verified Host">
                  <svg viewBox="0 0 32 32" style={{ display: 'block', height: '15px', width: '15px', fill: 'currentColor' }}>
                    <path d="m16 0c8.837 0 16 7.163 16 16s-7.163 16-16 16-16-7.163-16-16 7.163-16 16-16zm-2.07 22.93 11.2-11.2-1.41-1.41-9.79 9.79-4.2-4.2-1.41 1.41z" />
                  </svg>
                </span>
              </div>
              <div className="_IPinhY">Mirashya Homes</div>
              <div className="_kuaAPu">Host</div>
            </div>
            <div className="_MgwXXd">
              <div className="_uAiafM">
                <div className="_NQUHke">1,463</div>
                <div className="_tAbhrW">Reviews</div>
              </div>
              <div className="_uAiafM">
                <div className="_NQUHke">4.68★</div>
                <div className="_tAbhrW">Rating</div>
              </div>
              <div className="_uAiafM">
                <div className="_NQUHke">2</div>
                <div className="_tAbhrW">Years hosting</div>
              </div>
            </div>
          </div>
          <div className="_CTUlZl">
            <div className="_mTFISQ">
              <span className="ico">
                <svg viewBox="0 0 32 32" style={{ display: 'block', height: '24px', width: '24px', fill: 'currentColor' }}>
                  <path d="M26 6H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-6-2v2h-8V4h8z"/>
                </svg>
              </span>
              <span>My work: Hospitality</span>
            </div>
            <div className="_mTFISQ">
              <span className="ico">
                <svg viewBox="0 0 32 32" style={{ display: 'block', height: '24px', width: '24px', fill: 'currentColor' }}>
                  <path d="M16 2a14 14 0 1 0 14 14A14.016 14.016 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12.013 12.013 0 0 1-12 12z"/>
                </svg>
              </span>
              <span>Speaks English, Hindi</span>
            </div>
          </div>
        </div>

        <div>
          <div className="_xvXhkf">Co-Hosts</div>
          <div className="_eYdTlY">
            <div className="_wnLgSM">
              <img src="/assets/images/avatars/co1.jpg" alt="Sharath" />
              <span>Sharath</span>
            </div>
            <div className="_wnLgSM">
              <img src="/assets/images/avatars/co2.jpg" alt="Aman Dev Pahwa" />
              <span>Aman Dev Pahwa</span>
            </div>
            <div className="_wnLgSM">
              <img src="/assets/images/avatars/co3.jpg" alt="Maria Karen Priyanka" />
              <span>Maria Karen Priyanka</span>
            </div>
            <div className="_wnLgSM">
              <img src="/assets/images/avatars/rev5.jpeg" alt="Simran" />
              <span>Simran</span>
            </div>
            <div className="_wnLgSM">
              <img src="/assets/images/avatars/rev1.jpeg" alt="Pallavi" />
              <span>Pallavi</span>
            </div>
            <div className="_wnLgSM">
              <img src="/assets/images/avatars/rev2.jpeg" alt="Sanyukta" />
              <span>Sanyukta</span>
            </div>
            <div className="_wnLgSM">
              <div className="_vGeoQY">S</div>
              <span>Shruti</span>
            </div>
            <div className="_wnLgSM">
              <div className="_vGeoQY">A</div>
              <span>Amisha</span>
            </div>
          </div>
          <div className="_vQegXe">Host details</div>
          <div className="_gOWKSk">
            Response rate: 100%<br />
            Responds within an hour
          </div>
          <button className="_egLfkO" onClick={handleMessageHost}>Message host</button>
          <div className="_ZOpPkY">
            <span className="ico">
              <svg viewBox="0 0 32 32" style={{ display: 'block', height: '24px', width: '24px', fill: 'currentColor' }}>
                <path d="M16 2a12 12 0 0 0-12 12c0 8.5 10.3 15.4 11.4 16.1a1 1 0 0 0 1.2 0C17.7 29.4 28 22.5 28 14A12 12 0 0 0 16 2zm0 18a6 6 0 1 1 6-6 6.007 6.007 0 0 1-6 6z"/>
              </svg>
            </span>
            <span>To help protect your payment, always use Airbnb to send money and communicate with hosts.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
