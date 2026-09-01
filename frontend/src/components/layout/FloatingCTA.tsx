'use client';

import React, { useState } from 'react';
import { PhoneCall } from 'lucide-react';

interface FloatingCTAProps {
  onOpenConsultation?: () => void;
  onOpenStudioVisit?: () => void;
}

export const FloatingCTA: React.FC<FloatingCTAProps> = () => {
  const [isHovered, setIsHovered] = useState(false);
  const phoneNumber = '+91 89880 94445';
  const whatsappUrl =
    'https://wa.me/918988094445?text=' +
    encodeURIComponent('Hi Spiritual Home Solutions, I would like to inquire about interior design services for my home.');

  return (
    <div className="fixed right-3.5 sm:right-8 bottom-4 sm:bottom-8 z-50 flex flex-col items-end gap-2.5 sm:gap-3">
      {/* Direct phone call pill */}
      <a
        href="tel:+918988094445"
        className="glass-panel text-[#181B1D] px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold shadow-lg hover:shadow-xl flex items-center gap-2 border border-neutral-200 bg-white/95 transition-all hover:scale-105 active:scale-95 group cursor-pointer"
        aria-label="Call Spiritual Home Solutions"
      >
        <div className="w-5 h-5 rounded-full bg-[#181B1D] text-white flex items-center justify-center group-hover:bg-[#7A9E2D] transition-colors">
          <PhoneCall className="w-3 h-3" />
        </div>
        <span className="font-semibold text-xs sm:text-sm text-[#181B1D] group-hover:text-[#7A9E2D] transition-colors">
          {phoneNumber}
        </span>
      </a>

      {/* WhatsApp Redirect Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-[0_10px_25px_rgba(37,211,102,0.4)] transition-all duration-300 ease-out h-12 sm:h-14 cursor-pointer overflow-hidden border border-white/30 hover:scale-105 active:scale-95"
        style={{
          width: isHovered ? '200px' : '48px',
        }}
        aria-label="Chat with Spiritual Home Solutions on WhatsApp"
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

        {/* Text revealed when expanded */}
        <span
          className={`font-bold text-xs sm:text-sm whitespace-nowrap pl-4 pr-1 transition-opacity duration-200 flex items-center gap-1.5 ${
            isHovered ? 'opacity-100' : 'opacity-0 hidden'
          }`}
        >
          <span>Chat on WhatsApp</span>
        </span>

        {/* WhatsApp SVG Icon */}
        <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0 text-white">
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            stroke="currentColor"
            strokeWidth="0"
            fill="currentColor"
            className="w-6 h-6 sm:w-7 sm:h-7"
          >
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.97.54 1.961.83 2.796.83 3.183 0 5.768-2.587 5.768-5.766.001-3.182-2.585-5.817-5.768-5.817zm3.435 8.196c-.147.413-.734.757-1.029.789-.28.03-.63.053-1.802-.432-1.393-.578-2.28-1.996-2.35-2.088-.069-.092-.56-745-.56-1.42 0-.675.353-1.006.478-1.143.125-.138.273-.173.364-.173.09 0 .182.001.261.005.083.004.195-.032.304.233.113.275.385.94.419 1.009.034.069.057.149.011.24-.045.092-.069.149-.136.229-.068.08-.143.178-.204.24-.069.068-.14.143-.06.28.08.138.356.588.764.951.525.468.968.613 1.106.682.137.069.217.057.297-.034.08-.092.343-.401.434-.539.092-.138.183-.115.308-.069.126.046.797.376.934.445.137.069.229.103.263.161.034.057.034.332-.113.745z" />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.98-1.306A9.957 9.957 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.63 0-3.14-.49-4.407-1.332l-.316-.209-2.964.777.791-2.89-.228-.363A8.175 8.175 0 0 1 3.8 12c0-4.521 3.679-8.2 8.2-8.2 4.522 0 8.2 3.679 8.2 8.2 0 4.521-3.678 8.2-8.2 8.2z"
            />
          </svg>
        </div>
      </a>
    </div>
  );
};
