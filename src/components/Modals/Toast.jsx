import React from 'react';
import './Modals.css';

export default function Toast({ message, visible }) {
  return (
    <div 
      className={`_HALoyX ${visible ? '_fTQmRt' : ''}`} 
      id="_HALoyX" 
      role="status" 
      aria-live="polite"
    >
      {message}
    </div>
  );
}
