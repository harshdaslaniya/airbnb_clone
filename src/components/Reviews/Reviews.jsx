import React from 'react';
import { listingData } from '../../data/listing';
import RatingSummary from './RatingSummary';
import ReviewFilters from './ReviewFilters';
import ReviewCard from './ReviewCard';
import './Reviews.css';

export default function Reviews() {
  const { reviews } = listingData;

  return (
    <section className="_WNEjqG" id="reviews">
      {/* 1. Guest Favourite Header Banner */}
      <div className="_mXHiZG">
        <div className="_IPHKNm">
          <img src="/assets/images/ui/laurel-left.png" alt="" />
          <div className="_acYbbH">{reviews.overallScore}</div>
          <img src="/assets/images/ui/laurel-right.png" alt="" />
        </div>
        <div className="_MJJFdY">Guest favourite</div>
        <div className="_dVnTwq">{reviews.guestFavoriteText}</div>
        <button className="_cOOOjN" type="button">
          How reviews work
        </button>
      </div>

      {/* 2. Rating Breakdown & Subcategory Ratings */}
      <RatingSummary
        distribution={reviews.distribution}
        subcategories={reviews.subcategories}
      />

      {/* 3. Review Filter Chips */}
      <ReviewFilters chips={reviews.chips} />

      {/* 4. Review Cards List */}
      <div className="_RRsDBp">
        {reviews.list.map((rev) => (
          <ReviewCard key={rev.id} review={rev} />
        ))}
      </div>

      {/* 5. Show All 19 Reviews Button */}
      <button className="_XZuuKk" type="button">
        Show all {reviews.reviewsCount} reviews
      </button>
    </section>
  );
}
