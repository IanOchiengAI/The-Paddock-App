import React from "react";

interface PaddyAvatarProps {
  size?: number;
  className?: string;
}

export const PaddyAvatar: React.FC<PaddyAvatarProps> = ({ size = 48, className }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Helmet shape: rounded rectangle */}
      <rect x="15" y="20" width="70" height="65" rx="20" fill="#2A2A2A" />
      
      {/* Single red stripe */}
      <rect x="15" y="45" width="70" height="10" fill="#E8002D" />
      
      {/* Visor */}
      <rect x="20" y="30" width="60" height="15" rx="4" fill="#111111" fillOpacity="0.8" />
      
      {/* Headset arc */}
      <path d="M20 25C20 15 80 15 80 25" stroke="white" strokeWidth="2" strokeLinecap="round" />
      
      {/* Earpiece */}
      <circle cx="85" cy="50" r="6" fill="#2A2A2A" stroke="white" strokeWidth="1" />
      <circle cx="85" cy="50" r="2" fill="white" />
      
      {/* Mic arm */}
      <path d="M85 50C85 70 70 80 60 80" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="60" cy="80" r="3" fill="white" />
    </svg>
  );
};
