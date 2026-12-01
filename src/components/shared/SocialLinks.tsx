import React from 'react';
import { restaurantConfig } from '@/data/restaurant';

export interface SocialLinksProps {
  className?: string;
}

export function SocialLinks({ className }: SocialLinksProps) {
  const { socials } = restaurantConfig;
  const activeSocials = Object.entries(socials).filter(
    ([, url]) => url !== null
  );

  if (activeSocials.length === 0) {
    return null;
  }

  return (
    <div className={`flex items-center gap-4 ${className || ''}`}>
      {activeSocials.map(([platform, url]) => (
        <a
          key={platform}
          href={url as string}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-wider text-[#B9AA91] hover:text-[#C99A43] transition-colors"
        >
          {platform}
        </a>
      ))}
    </div>
  );
}
