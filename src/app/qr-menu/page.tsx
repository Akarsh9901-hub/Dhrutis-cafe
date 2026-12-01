import React from 'react';
import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { menuItems } from '@/data/menu';
import { MenuGrid } from '@/components/menu/MenuGrid';
import { restaurantConfig } from '@/data/restaurant';

export const metadata: Metadata = {
  title: `Mobile QR Menu | ${restaurantConfig.name}`,
  description: 'Fast, mobile-optimised digital table menu for restaurant guests.',
};

export default function QrMenuPage() {
  const publishedItems = menuItems.filter((item) => item.isPublished);

  return (
    <div className="py-8 md:py-12 bg-[#080808]">
      <Container className="max-w-xl">
        <SectionHeading
          eyebrow="Table Service"
          title="Dhruti's Quick Menu"
          subtitle="Lightweight digital ordering menu designed for mobile devices."
        />
        <div className="mt-6">
          <MenuGrid
            items={publishedItems}
            emptyMessage="Table digital menu will be available once the active service hours commence."
          />
        </div>
      </Container>
    </div>
  );
}
