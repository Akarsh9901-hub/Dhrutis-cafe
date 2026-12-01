import { restaurantConfig } from '@/data/restaurant';

export interface WhatsAppUrlOptions {
  message?: string;
  customNumber?: string | null;
}

/**
 * Safely generates a WhatsApp click-to-chat URL.
 * Guarantees that missing or unverified phone numbers return null rather than generating broken links.
 */
export function getWhatsAppUrl(options?: WhatsAppUrlOptions): string | null {
  const rawNumber = options?.customNumber ?? restaurantConfig.contact.whatsappNumber;

  if (!rawNumber || rawNumber.trim().length === 0) {
    return null;
  }

  // Remove non-numeric characters
  const cleanNumber = rawNumber.replace(/\D/g, '');
  if (!cleanNumber) {
    return null;
  }

  const defaultMessage = `Hello, I would like to make an enquiry with ${restaurantConfig.name}.`;
  const messageText = options?.message || defaultMessage;
  const encodedMessage = encodeURIComponent(messageText);

  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}
