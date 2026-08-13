import React, { useState } from 'react';

const starPath = "m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z";

export default function ReviewCard({ review }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = review.comment.length > 160;

  return (
    <div className="_OxFhJw">
      <div className="head">
        {review.avatar ? (
          <img className="_nCtqsh" src={review.avatar} alt={review.author} />
        ) : (
          <div className="_VlFmUV" style={review.letterStyle}>
            {review.author.charAt(0)}
          </div>
        )}
        <div>
          <div className="_ZWkpdw">{review.author}</div>
          <div className="_PjSQBI">{review.tenure}</div>
        </div>
      </div>

      <div className="_TjrxaG">
        <span className="_XJKtyD">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star}>
              <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }}>
                <path fillRule="evenodd" d={starPath} />
              </svg>
            </span>
          ))}
        </span>
        <span>·</span>
        <span>{review.date}</span>
      </div>

      <div className={`_CfRTjD ${isLong && !isExpanded ? '_kfKUOt' : ''}`}>
        {review.comment}
      </div>

      {isLong && (
        <button
          className="_lQlyVc"
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  );
}
