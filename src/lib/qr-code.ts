import QRCode from 'qrcode';

export interface QRCodeOptions {
  width?: number;
  margin?: number;
  color?: {
    dark?: string;
    light?: string;
  };
}

/**
 * Generates a data URL for a QR code string.
 */
export async function generateQrCodeDataUrl(
  content: string,
  options?: QRCodeOptions
): Promise<string> {
  try {
    return await QRCode.toDataURL(content, {
      width: options?.width || 300,
      margin: options?.margin || 2,
      color: {
        dark: options?.color?.dark || '#080808',
        light: options?.color?.light || '#F8F4EC',
      },
    });
  } catch (error) {
    console.error('Failed to generate QR Code:', error);
    throw new Error('QR code generation failed.');
  }
}
