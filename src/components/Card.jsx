import React from 'react';

/**
 * Reusable Card component.
 * @param {object} props - Component props.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - Card content.
 */
function Card({ className = '', children }) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {children}
    </div>
  );
}

export default Card;