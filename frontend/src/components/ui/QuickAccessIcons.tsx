import React from 'react';

type IconProps = { className?: string };

/**
 * Custom duotone Gold (#FFCD05 / #F7B500) & Heritage Bronze (#714508 / #482C04)
 * civic icons crafted specifically for the Aranayake PS Quick-Access dock.
 */
export const PayOnlineIcon: React.FC<IconProps> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="8" width="24" height="17" rx="4" fill="#FDF8EE" stroke="#714508" strokeWidth="1.8" />
    <path d="M3 13.5H27" stroke="#714508" strokeWidth="1.8" />
    <rect x="6.5" y="17.5" width="7" height="3.2" rx="1.2" fill="#FFCD05" />
    <circle cx="26.5" cy="24.5" r="6.5" fill="#FFCD05" stroke="#482C04" strokeWidth="1.6" />
    <path
      d="M23.8 24.6L25.6 26.4L29.3 22.6"
      stroke="#111518"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CitizenServicesIcon: React.FC<IconProps> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 4L31 11.5H5L18 4Z"
      fill="#FFCD05"
      stroke="#714508"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <rect x="6" y="27.5" width="24" height="3.5" rx="1.5" fill="#FDF8EE" stroke="#714508" strokeWidth="1.8" />
    <path
      d="M9.5 14.5V25M15.2 14.5V25M20.8 14.5V25M26.5 14.5V25"
      stroke="#714508"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="18" cy="8.7" r="1.4" fill="#482C04" />
  </svg>
);

export const FormsDownloadIcon: React.FC<IconProps> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M8 5.5C8 4.4 8.9 3.5 10 3.5H20.5L27 10V28.5C27 29.6 26.1 30.5 25 30.5H10C8.9 30.5 8 29.6 8 28.5V5.5Z"
      fill="#FDF8EE"
      stroke="#714508"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M20 3.5V10.5H27" stroke="#714508" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M12.5 15H20.5M12.5 19.5H18" stroke="#714508" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="25.5" cy="25.5" r="6.5" fill="#FFCD05" stroke="#482C04" strokeWidth="1.6" />
    <path
      d="M25.5 22.3V28.2M25.5 28.2L23 25.8M25.5 28.2L28 25.8"
      stroke="#111518"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const RtiTransparencyIcon: React.FC<IconProps> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 6V29M11 29H25"
      stroke="#714508"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path d="M8 11.5H28" stroke="#714508" strokeWidth="1.9" strokeLinecap="round" />
    <path
      d="M8 11.5L4.5 19.5C4.5 21.7 6.3 23 8.5 23C10.7 23 12.5 21.7 12.5 19.5L9 11.5"
      fill="#FFCD05"
      stroke="#482C04"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M27 11.5L23.5 19.5C23.5 21.7 25.3 23 27.5 23C29.7 23 31.5 21.7 31.5 19.5L28 11.5"
      fill="#FDF8EE"
      stroke="#714508"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="7" r="2.5" fill="#FFCD05" stroke="#482C04" strokeWidth="1.5" />
  </svg>
);

export const ContactOfficeIcon: React.FC<IconProps> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 4.5C12.2 4.5 7.5 9 7.5 14.8C7.5 22.3 18 31.5 18 31.5C18 31.5 28.5 22.3 28.5 14.8C28.5 9 23.8 4.5 18 4.5Z"
      fill="#FDF8EE"
      stroke="#714508"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="14.8" r="5" fill="#FFCD05" stroke="#482C04" strokeWidth="1.6" />
    <circle cx="18" cy="14.8" r="1.7" fill="#111518" />
    <path
      d="M28.2 7.2C29.8 8.4 31 10.2 31.4 12.2"
      stroke="#F7B500"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);
