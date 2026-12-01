import React from 'react';
import { MenuItem } from '@/types';
import { MenuCard } from '@/components/menu/MenuCard';

export interface MenuGridProps {
  items: MenuItem[];
  emptyMessage?: string;
}

export function MenuGrid({
  items,
  emptyMessage = 'No menu items available at this time.',
}: MenuGridProps) {
  if (items.length === 0) {
    return (
      <div className="py-12 text-center text-[#B9AA91]">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
    </div>
  );
}
