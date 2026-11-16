import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Resumer.cv — Free ATS-Friendly Resume Builder and ATS Resume Checker';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 700, opacity: 0.9 }}>
          <span>resumer.cv</span>
        </div>
        <div style={{ marginTop: 32, fontSize: 76, fontWeight: 800, lineHeight: 1.1, maxWidth: 980 }}>
          Free ATS Resume Builder
        </div>
        <div style={{ marginTop: 24, fontSize: 40, fontWeight: 500, opacity: 0.9, maxWidth: 900 }}>
          Build a resume online free. No watermark. No sign-up.
        </div>
        <div style={{ marginTop: 48, display: 'flex', gap: 20, fontSize: 28, fontWeight: 600 }}>
          <span style={{ background: 'rgba(255,255,255,0.16)', padding: '14px 26px', borderRadius: 12 }}>
            ATS Checker
          </span>
          <span style={{ background: 'rgba(255,255,255,0.16)', padding: '14px 26px', borderRadius: 12 }}>
            Resume Templates
          </span>
          <span style={{ background: 'rgba(255,255,255,0.16)', padding: '14px 26px', borderRadius: 12 }}>
            Instant PDF
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}