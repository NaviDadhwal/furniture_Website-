'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'color';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  useImage?: boolean;
  className?: string;
  href?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  size = 'md',
  showText = true,
  useImage = false,
  className = '',
  href,
}) => {
  // Dimension configurations
  const dimensions = {
    sm: { height: 28, iconSize: 26, textTitle: 'text-sm', textSub: 'text-[8.5px]', tracking: 'tracking-[0.14em]' },
    md: { height: 36, iconSize: 34, textTitle: 'text-base sm:text-lg', textSub: 'text-[9.5px] sm:text-[10.5px]', tracking: 'tracking-[0.16em]' },
    lg: { height: 48, iconSize: 44, textTitle: 'text-xl sm:text-2xl', textSub: 'text-xs sm:text-sm', tracking: 'tracking-[0.18em]' },
    xl: { height: 60, iconSize: 56, textTitle: 'text-2xl sm:text-3xl', textSub: 'text-sm sm:text-base', tracking: 'tracking-[0.20em]' },
  }[size];

  // Color configurations based on background variant
  const isDarkBg = variant === 'dark';
  const charcoalColor = isDarkBg ? '#FFFFFF' : '#181B1D';
  const windowColor = isDarkBg ? '#8E9992' : '#BAC2BA';
  const greenColor = '#7A9E2D';

  const logoIcon = (
    <svg
      viewBox="0 0 100 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
      style={{ height: `${dimensions.iconSize}px`, width: 'auto' }}
      aria-hidden="true"
    >
      {/* Left Outer Roof Slope & Peak (Charcoal) */}
      <path
        d="M 2 40 L 26 15 L 35 24"
        stroke={charcoalColor}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Left House Window (4 Panes) */}
      <rect x="21" y="27" width="4.5" height="4.5" fill={windowColor} rx="0.5" />
      <rect x="28" y="27" width="4.5" height="4.5" fill={windowColor} rx="0.5" />
      <rect x="21" y="34" width="4.5" height="4.5" fill={windowColor} rx="0.5" />
      <rect x="28" y="34" width="4.5" height="4.5" fill={windowColor} rx="0.5" />

      {/* Right House Window (4 Panes) */}
      <rect x="58" y="27" width="4.5" height="4.5" fill={windowColor} rx="0.5" />
      <rect x="65" y="27" width="4.5" height="4.5" fill={windowColor} rx="0.5" />
      <rect x="58" y="34" width="4.5" height="4.5" fill={windowColor} rx="0.5" />
      <rect x="65" y="34" width="4.5" height="4.5" fill={windowColor} rx="0.5" />

      {/* Green Checkmark / Ascending Central Peak */}
      <path
        d="M 26 15 L 40 37 L 68 5"
        stroke={greenColor}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right Roof Downward Slope (Charcoal) */}
      <path
        d="M 68 5 L 94 40"
        stroke={charcoalColor}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const content = (
    <div className={`flex items-center gap-2.5 sm:gap-3 group select-none ${className}`}>
      {useImage ? (
        <div className="relative overflow-hidden rounded-md flex-shrink-0" style={{ height: `${dimensions.iconSize}px` }}>
          <Image
            src="/logo.jpeg"
            alt="Spiritual Home Solutions"
            width={dimensions.iconSize * 2.5}
            height={dimensions.iconSize}
            className="h-full w-auto object-contain"
            priority
          />
        </div>
      ) : (
        <>
          {logoIcon}
          {showText && (
            <div className="flex flex-col justify-center leading-none">
              <span
                className={`font-sans font-black uppercase tracking-tight leading-none ${dimensions.textTitle}`}
                style={{ color: charcoalColor, letterSpacing: '-0.02em' }}
              >
                Spiritual
              </span>
              <span
                className={`font-sans font-extrabold uppercase ${dimensions.tracking} leading-none mt-1 ${dimensions.textSub}`}
                style={{ color: greenColor }}
              >
                Home Solutions
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center focus:outline-none" aria-label="Spiritual Home Solutions Home">
        {content}
      </Link>
    );
  }

  return content;
};
