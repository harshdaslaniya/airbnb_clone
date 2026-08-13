import React from 'react';
import { listingData } from '../../data/listing';
import './ListingDetails.css';

export default function ListingSpecs() {
  const { subtitle, specs } = listingData;

  return (
    <div className="_gRekoP">
      <h2>{subtitle}</h2>
      <div className="_ooNURW">
        {specs.guests} guests · {specs.bedrooms} bedroom · {specs.beds} bed · {specs.bathrooms} bathroom
      </div>
    </div>
  );
}
