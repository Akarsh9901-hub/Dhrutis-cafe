'use client';

import React from 'react';
import { MenuCategorySlug } from '@/types';

export interface MenuFiltersProps {
  categories: { label: string; value: MenuCategorySlug | 'all' }[];
  activeCategory: MenuCategorySlug | 'all';
  onSelectCategory: (category: MenuCategorySlug | 'all') => void;
}

export function MenuFilters({
  categories,
  activeCategory,
  onSelectCategory,
}: MenuFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 py-4">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.value;
        return (
          <button
            key={cat.value}
            type="button"
            onClick={() => onSelectCategory(cat.value)}
            className={`px-4 py-2 text-xs uppercase tracking-wider rounded transition-colors ${
              isActive
                ? 'bg-[#C99A43] text-[#080808] font-semibold'
                : 'bg-[#17130E] text-[#B9AA91] hover:text-[#F8F4EC] border border-[#C99A43]/20'
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
