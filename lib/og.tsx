import { ImageResponse } from 'next/og'

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630
}

export interface ToolOgOptions {
  badge: string
  title: string
  subtitle: string
  footerLeft: string
  accentHex?: string
  glowHex?: string
}

export function createToolOgImage({
  badge,
  title,
  subtitle,
  footerLeft,
  accentHex = '#38BDF8',
  glowHex = '#102446'
}: ToolOgOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: `linear-gradient(135deg, #070B14 0%, #0F172A 58%, ${glowHex} 100%)`,
          color: '#F8FAFC',
          fontFamily: 'sans-serif'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                fontWeight: 800,
                color: '#FFFFFF'
              }}
            >
              &lt;JD/&gt;
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.02em' }}>
                JuanDRSoft
              </span>
              <span style={{ fontSize: '14px', color: '#94A3B8', letterSpacing: '0.14em' }}>
                HERRAMIENTAS GRATUITAS · COLOMBIA
              </span>
            </div>
          </div>

          <div
            style={{
              padding: '10px 22px',
              borderRadius: '9999px',
              border: `1px solid ${accentHex}`,
              background: 'rgba(15, 23, 42, 0.72)',
              color: accentHex,
              fontSize: '18px',
              fontWeight: 700
            }}
          >
            {badge}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1000px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.03em'
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: '25px', color: '#CBD5E1', lineHeight: 1.4 }}>{subtitle}</div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.22)',
            paddingTop: '24px',
            fontSize: '19px',
            color: '#94A3B8'
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ color: accentHex, fontWeight: 700 }}>juandrsoft.com/herramientas</span>
        </div>
      </div>
    ),
    { ...OG_IMAGE_SIZE }
  )
}
