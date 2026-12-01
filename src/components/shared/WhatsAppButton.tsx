import React from 'react';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { Button } from '@/components/ui/Button';

export interface WhatsAppButtonProps {
  message?: string;
  className?: string;
  label?: string;
}

export function WhatsAppButton({
  message,
  className,
  label = 'WhatsApp Enquiry',
}: WhatsAppButtonProps) {
  const url = getWhatsAppUrl({ message });

  if (!url) {
    return null;
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block"
    >
      <Button variant="outline" className={className}>
        {label}
      </Button>
    </a>
  );
}
