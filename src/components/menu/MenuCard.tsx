import React from 'react';
import { MenuItem } from '@/types';
import { APP_CONFIG } from '@/lib/constants';

export interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="rounded-lg border border-[#C99A43]/20 bg-[#17130E] p-6 transition-all hover:border-[#C99A43]/50">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-serif text-[#F8F4EC]">{item.name}</h3>
          {item.description && (
            <p className="mt-1 text-sm text-[#B9AA91] leading-relaxed">
              {item.description}
            </p>
          )}
        </div>
        {item.price !== null && (
          <span className="font-medium text-[#C99A43]">
            {APP_CONFIG.CURRENCY_SYMBOL}{item.price}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-center gap-2">
        {item.isVegetarian && (
          <span className="inline-block rounded border border-green-600/40 px-2 py-0.5 text-[10px] text-green-400">
            Veg
          </span>
        )}
        {item.isBestseller && (
          <span className="inline-block rounded border border-[#C99A43]/40 px-2 py-0.5 text-[10px] text-[#E7C477]">
            Bestseller
          </span>
        )}
      </div>
    </article>
  );
}
