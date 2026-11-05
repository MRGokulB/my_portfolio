import React from 'react';

export const HaikeiContours = ({ className = 'opacity-[0.04]' }) => (
  <svg
    aria-hidden="true"
    className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1440 900"
    fill="none"
    preserveAspectRatio="none"
  >
    <path
      d="M0,288L48,272C96,256,192,224,288,229.3C384,235,480,277,576,282.7C672,288,768,256,864,224C960,192,1056,160,1152,165.3C1248,171,1344,213,1392,234.7L1440,256L1440,900L1392,900C1344,900,1248,900,1152,900C1056,900,960,900,864,900C768,900,672,900,576,900C480,900,384,900,288,900C192,900,96,900,48,900L0,900Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M0,480L48,453.3C96,427,192,373,288,373.3C384,373,480,427,576,442.7C672,459,768,437,864,405.3C960,373,1056,331,1152,336C1248,341,1344,395,1392,421.3L1440,448"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M0,640L48,608C96,576,192,512,288,506.7C384,501,480,555,576,576C672,597,768,587,864,554.7C960,523,1056,469,1152,464C1248,459,1344,501,1392,522.7L1440,544"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="4 8"
    />
  </svg>
);

export const HaikeiScatterGrid = ({ className = 'opacity-[0.035]' }) => (
  <svg
    aria-hidden="true"
    className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    xmlns="http://www.w3.org/2000/svg"
    width="100%"
    height="100%"
  >
    <defs>
      <pattern id="haikei-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="currentColor" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#haikei-dots)" />
  </svg>
);

export const HaikeiWaveDivider = ({ className = '' }) => (
  <div className={`w-full overflow-hidden leading-none ${className}`}>
    <svg
      aria-hidden="true"
      className="relative block w-full h-12 text-background"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
    >
      <path
        d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
        fill="currentColor"
      />
    </svg>
  </div>
);

export default HaikeiContours;
