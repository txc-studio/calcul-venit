import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Calculator Salarii România 2026 — calcul net și brut';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          padding: '60px',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px', marginBottom: '40px' }}>
          <span style={{ fontSize: 96, lineHeight: 1 }}>🇷🇴</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span
              style={{
                color: 'white',
                fontSize: 80,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: '-2px',
              }}
            >
              Calcul Venit
            </span>
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 30, fontWeight: 400 }}>
              Calculator Salarii România 2026
            </span>
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {['CAS 25%', 'CASS 10%', 'Impozit 10%', 'Brut ↔ Net', 'Bonuri de masă', 'Gratuit'].map(
            (tag) => (
              <div
                key={tag}
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  borderRadius: '999px',
                  padding: '12px 28px',
                  color: 'white',
                  fontSize: 26,
                  fontWeight: 600,
                }}
              >
                {tag}
              </div>
            ),
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            position: 'absolute',
            bottom: '40px',
            color: 'rgba(255,255,255,0.5)',
            fontSize: 22,
          }}
        >
          calculvenit.ro
        </div>
      </div>
    ),
    { ...size },
  );
}
