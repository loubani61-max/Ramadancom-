import React from 'react';

interface RamadanLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const RamadanLogo: React.FC<RamadanLogoProps> = ({ size = 'md' }) => {
  const sizeClasses =
    size === 'sm'
      ? 'h-9 w-9 rounded-xl'
      : size === 'lg'
        ? 'h-14 w-14 rounded-2xl'
        : 'h-11 w-11 rounded-xl';

  const svgSize = size === 'sm' ? 20 : size === 'lg' ? 30 : 24;

  return (
    <div
      className={`terracotta-tile flex shrink-0 items-center justify-center ${sizeClasses}`}
      aria-label="Logo Ramadan 2027"
    >
      <svg
        width={svgSize}
        height={svgSize}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle geometric outer arch / lantern frame */}
        <path
          d="M17.8 20.6C14.1 20.6 11.1 17.6 11.1 13.9C11.1 10.6 13.5 7.8 16.7 7.3C15.9 7.0 15.0 6.8 14.0 6.8C9.9 6.8 6.6 10.1 6.6 14.2C6.6 18.3 9.9 21.6 14.0 21.6C16.2 21.6 18.2 20.6 19.6 19.0C19.0 20.0 18.4 20.6 17.8 20.6Z"
          fill="#151210"
        />
        <path
          d="M17.2 7.2C13.6 7.8 10.9 10.9 10.9 14.6C10.9 18.2 13.5 21.2 17.0 21.9C15.9 22.3 14.8 22.5 13.6 22.5C8.9 22.5 5.1 18.7 5.1 14C5.1 9.3 8.9 5.5 13.6 5.5C15.0 5.5 16.3 5.8 17.5 6.5C17.4 6.7 17.3 7.0 17.2 7.2Z"
          fill="#151210"
        />
        {/* Four-point celestial star */}
        <path
          d="M20.2 7.5L21.0 9.6L23.1 10.4L21.0 11.2L20.2 13.3L19.4 11.2L17.3 10.4L19.4 9.6L20.2 7.5Z"
          fill="#151210"
        />
        {/* Tiny accent dot */}
        <circle cx="21.8" cy="15.8" r="1.05" fill="#151210" />
      </svg>
    </div>
  );
};
