import { promises as fs } from 'node:fs'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { LATEST_VERSION } from './lib/site'

export const dynamic = 'force-static'

export const alt = 'Envis - Development Environment Manager'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function OgImage() {
  const icon = await fs.readFile(path.join(process.cwd(), 'public', 'app-icon.png'))
  const iconSrc = `data:image/png;base64,${icon.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#030303',
          backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(147, 51, 234, 0.1) 0%, transparent 50%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 40,
          }}
        >
          {/* New Envis app icon */}
          <img src={iconSrc} width={120} height={120} alt="Envis" />
          
          {/* Title */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                fontSize: 72,
                fontWeight: 'bold',
                color: 'white',
                letterSpacing: '-0.02em',
              }}
            >
              Envis
            </div>
            <div
              style={{
                fontSize: 32,
                color: '#9CA3AF',
                textAlign: 'center',
                maxWidth: 800,
              }}
            >
              Development environment manager
            </div>
          </div>

          {/* Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 24px',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              border: '2px solid rgba(16, 185, 129, 0.3)',
              borderRadius: 24,
              fontSize: 20,
              color: '#10B981',
            }}
          >
            v{LATEST_VERSION} • 开源 • GPL-3.0
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
