import { NextResponse } from 'next/server';
import { ADSENSE_CLIENT_ID, getAdSensePublisherId } from '@/lib/adsense';

export const dynamic = 'force-dynamic';

/**
 * Serves /ads.txt dynamically from NEXT_PUBLIC_ADSENSE_CLIENT_ID (or ADSENSE_PUBLISHER_ID / default).
 * Google AdSense requires: google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
 */
export function GET() {
  const rawId = (process.env.ADSENSE_PUBLISHER_ID || ADSENSE_CLIENT_ID || '').trim();
  const publisherId = getAdSensePublisherId(rawId);
  const isValidPublisher = /^pub-\d{10,}$/.test(publisherId);

  const body = isValidPublisher
    ? `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`
    : `# ads.txt for resumer.cv\n# Set NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX in your environment to activate your Google AdSense record.\n`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
