import React from 'react';
import { listingData } from '../../data/listing';
import './ListingDetails.css';

export default function HostInfo() {
  const { host } = listingData;

  return (
    <div className="_McRwJR">
      <img className="_ahDDBA" src={host.avatar} alt={host.name} />
      <div>
        <div className="_ZWkpdw">Hosted by {host.name}</div>
        <div className="meta">{host.yearsHosting} years hosting</div>
      </div>
    </div>
  );
}
