export const DEFAULT_ADSENSE_CLIENT_ID = 'ca-pub-7399342544837571';

export const ADSENSE_CLIENT_ID = (
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || DEFAULT_ADSENSE_CLIENT_ID
).trim();

export const HAS_ADSENSE_CLIENT = /^ca-pub-\d{10,}$/.test(ADSENSE_CLIENT_ID);

export function getAdSensePublisherId(clientId: string = ADSENSE_CLIENT_ID): string {
  const trimmed = clientId.trim();
  return trimmed.startsWith('ca-') ? trimmed.slice(3) : trimmed;
}
