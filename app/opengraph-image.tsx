import { ImageResponse } from 'next/og'

export const alt =
  'JuanDRSoft — Estudio de Desarrollo de Software en Colombia por Juan Diego Ríos Sáenz'
export const size = {
  width: 1200,
  height: 630
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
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
          background: 'linear-gradient(135deg, #070B14 0%, #0F172A 60%, #102446 100%)',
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
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}
          >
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
                SOFTWARE STUDIO · COLOMBIA
              </span>
            </div>
          </div>

          <div
            style={{
              padding: '10px 20px',
              borderRadius: '9999px',
              border: '1px solid rgba(59, 130, 246, 0.4)',
              background: 'rgba(59, 130, 246, 0.14)',
              color: '#93C5FD',
              fontSize: '18px',
              fontWeight: 600
            }}
          >
            Armenia, Colombia · Remoto Global
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '980px' }}>
          <div
            style={{
              fontSize: '56px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em'
            }}
          >
            Desarrollo de Software a Medida, Plataformas SaaS y Automatización con IA
          </div>
          <div style={{ fontSize: '24px', color: '#CBD5E1', lineHeight: 1.4 }}>
            Liderado por Juan Diego Ríos Sáenz · Experiencia en sistemas empresariales, mapas y
            productos digitales para Colombia, América y Europa.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            paddingTop: '24px',
            fontSize: '18px',
            color: '#94A3B8'
          }}
        >
          <span>React · Next.js · React Native · Node.js · n8n · IA</span>
          <span style={{ color: '#38BDF8', fontWeight: 700 }}>
            5.0 / 5.0 · Clientes Internacionales
          </span>
        </div>
      </div>
    ),
    { ...size }
  )
}
