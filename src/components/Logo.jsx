import React from 'react';

const Logo = ({ className = "h-10 w-auto" }) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Abstract Icon: Two nodes connected */}
      <svg 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-full w-auto aspect-square"
      >
         <defs>
            <linearGradient id="logo-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1F4FD8" />
                <stop offset="100%" stopColor="#2BB0A6" />
            </linearGradient>
         </defs>

         {/* Left Node (Primary Blue) */}
         <circle cx="10" cy="20" r="6" fill="#1F4FD8" />
         
         {/* Right Node (Teal Green) */}
         <circle cx="30" cy="20" r="6" fill="#2BB0A6" />
         
         {/* Connecting Flow Line */}
         <path 
            d="M10 20 C 15 20, 15 20, 20 20 C 25 20, 25 20, 30 20" 
            stroke="url(#logo-gradient)" 
            strokeWidth="4" 
            strokeLinecap="round"
            className="opacity-90"
         />
         {/* Dynamic Curve Overlay */}
         <path 
            d="M10 20 C 15 20, 16 12, 20 20 C 24 28, 25 20, 30 20" 
            stroke="url(#logo-gradient)" 
            strokeWidth="3" 
            strokeLinecap="round"
            fill="none"
         />
      </svg>
      
      {/* Text */}
      <span className="font-heading font-bold text-2xl tracking-tight text-gray-900">
        Wasla
      </span>
    </div>
  );
};

export default Logo;
