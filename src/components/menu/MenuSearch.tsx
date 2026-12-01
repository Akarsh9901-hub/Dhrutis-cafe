'use client';

import React from 'react';
import { Search } from 'lucide-react';

export interface MenuSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
}

export function MenuSearch({
  searchTerm,
  onSearchChange,
  placeholder = 'Search dishes...',
}: MenuSearchProps) {
  return (
    <div className="relative max-w-md mx-auto w-full">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B9AA91]" />
      <input
        type="search"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded border border-[#C99A43]/30 bg-[#17130E] py-2.5 pl-10 pr-4 text-sm text-[#F8F4EC] placeholder-[#B9AA91]/60 focus:border-[#C99A43] focus:outline-none"
      />
    </div>
  );
}
