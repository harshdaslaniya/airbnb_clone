import React from 'react';

export default function ReviewFilters({ chips }) {
  return (
    <div className="_rDgNVk">
      {chips.map((chip, idx) => (
        <button key={idx} className="_fghUgF" type="button">
          <img className="_WevcZP" src={chip.icon} alt="" aria-hidden="true" />
          {chip.name} <span className="_nrzMKB">{chip.count}</span>
        </button>
      ))}
    </div>
  );
}
