import React from 'react';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { menuItems } from '@/data/menu';
import { MenuGrid } from '@/components/menu/MenuGrid';
import { restaurantConfig } from '@/data/restaurant';

export const metadata: Metadata = {
  title: `Digital Menu | ${restaurantConfig.name}`,
  description: 'Browse the complete digital menu for authentic flavours and fine dine specials.',
};

export default function MenuPage() {
  const publishedItems = menuItems.filter((item) => item.isPublished);

  return (
    <div className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="A Culinary Journey"
          title="Digital Dining Menu"
          subtitle="Carefully prepared with traditional techniques and finest ingredients."
        />
        <MenuGrid
          items={publishedItems}
          emptyMessage="Our full dining menu is currently being updated. Please consult our staff in-house for the day's special offerings."
        />
      </Container>
    </div>
  );
}
