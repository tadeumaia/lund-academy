import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'Método TF3060 - Treinamento Especializado para Mulheres 30-60 Anos'
export const size = {
  width: 1200,
  height: 675, // Twitter prefers 1.91:1 aspect ratio
}
export const contentType = 'image/png'

export default async function Image() {
  try {
    return new ImageResponse(
      (
        <div
          style={{
            background: 'black',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px',
            position: 'relative',
            fontFamily: 'system-ui',
          }}
        >
          {/* Gradient Background */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle at top right, rgba(241,106,40,0.15), transparent 70%)',
              zIndex: 0,
            }}
          />

          {/* Logo */}
          <div
            style={{
              position: 'absolute',
              top: '32px',
              left: '48px',
              width: '60px',
              height: '60px',
              display: 'flex',
              alignItems: 'center',
              zIndex: 1,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 246.793 246.795"
              style={{ width: '100%', height: '100%' }}
            >
              <path
                d="M0 0v24.638h-57.412a36.953 36.953 0 0 1-1.574 3.82l40.59 40.591-17.421 17.422-40.591-40.591a36.756 36.756 0 0 1-3.821 1.575v57.412h-24.638V47.455a37.061 37.061 0 0 1-3.821-1.574l-40.59 40.59-17.422-17.422 40.591-40.59a36.846 36.846 0 0 1-1.575-3.821h-57.411V0h57.411a36.756 36.756 0 0 1 1.575-3.821l-40.591-40.59 17.422-17.422 40.591 40.59a37.044 37.044 0 0 1 3.82-1.574v-57.412h24.638v57.412c1.308.458 2.585.979 3.821 1.575l40.591-40.591 17.421 17.422-40.59 40.59A36.97 36.97 0 0 1-57.412 0z"
                style={{
                  fill: "#f16a28",
                  fillOpacity: 1,
                  fillRule: "nonzero",
                  stroke: "none",
                }}
                transform="matrix(1.33333 0 0 -1.33333 246.793 139.823)"
              />
            </svg>
          </div>

          {/* Main Content */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px',
              zIndex: 1,
              marginTop: '40px',
            }}
          >
            {/* Brand Tag */}
            <div
              style={{
                background: '#F16A28',
                padding: '12px 24px',
                borderRadius: '24px',
                fontSize: '28px',
                color: 'white',
                marginBottom: '8px',
                fontWeight: 'bold',
              }}
            >
              Método TF3060
            </div>

            {/* Title */}
            <div
              style={{
                fontSize: '64px',
                fontWeight: 'bold',
                color: 'white',
                textAlign: 'center',
                lineHeight: 1.1,
                maxWidth: '900px',
                letterSpacing: '-0.02em',
              }}
            >
              O Fim do Treino Chato e Genérico
            </div>

            {/* Subtitle */}
            <div
              style={{
                fontSize: '36px',
                color: '#F16A28',
                textAlign: 'center',
                maxWidth: '800px',
                fontWeight: 'bold',
              }}
            >
              Para Mulheres de 30 a 60 Anos
            </div>

            {/* Features */}
            <div
              style={{
                display: 'flex',
                gap: '20px',
                marginTop: '24px',
              }}
            >
              {['Baseado em Evidências', 'Elimina Dores', 'Resultados Comprovados'].map((text) => (
                <div
                  key={text}
                  style={{
                    background: 'rgba(241,106,40,0.1)',
                    padding: '16px 32px',
                    borderRadius: '16px',
                    fontSize: '20px',
                    color: 'white',
                    border: '1px solid rgba(241,106,40,0.2)',
                  }}
                >
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
      {
        ...size,
      }
    )
  } catch (e: any) {
    console.log(`${e.message}`)
    return new Response(`Failed to generate the image`, {
      status: 500,
    })
  }
}
