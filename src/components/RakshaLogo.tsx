import React from 'react';

interface RakshaLogoProps {
  size?: number;
  className?: string;
}

export const RakshaLogo: React.FC<RakshaLogoProps> = ({ size = 36, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Solid Carbon Black Shield */}
      <path
        d="M24 3.5L7.5 9.8V22.4C7.5 33.1 14.5 41.7 24 44.5C33.5 41.7 40.5 33.1 40.5 22.4V9.8L24 3.5Z"
        fill="#171717"
      />
      {/* Inner Safety Orange Crest */}
      <path
        d="M24 9.5L13 13.8V22.2C13 29.6 17.7 35.6 24 37.8C30.3 35.6 35 29.6 35 22.2V13.8L24 9.5Z"
        fill="#F15A38"
      />
      {/* Electric Lime Verification Check */}
      <path
        d="M19 23.6L22.5 27.1L30 19.2"
        stroke="#D9F36A"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
