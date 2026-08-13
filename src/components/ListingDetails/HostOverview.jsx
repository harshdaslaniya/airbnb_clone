import React from 'react';
import { listingData } from '../../data/listing';
import './ListingDetails.css';

export default function HostOverview() {
  const { subtitle, specs, host } = listingData;

  return (
    <>
      <div className="_gRekoP">
        <h2>{subtitle}</h2>
        <div className="_ooNURW">
          {specs.guests} guests · {specs.bedrooms} bedroom · {specs.beds} bed · {specs.bathrooms} bathroom
        </div>
      </div>
      <div className="_McRwJR">
        <img className="_ahDDBA" src={host.avatar} alt={host.name} />
        <div>
          <div className="_ZWkpdw">Hosted by {host.name}</div>
          <div className="meta">{host.yearsHosting} years hosting</div>
        </div>
      </div>
    </>
  );
}
