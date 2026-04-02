// ============================================
// ROTINA 10X — Meditação 10x
// ============================================

import { useState } from 'react'

interface Video {
  id: string
  titulo: string
  num: number
}

const PLAYLIST: Video[] = [
  { id: 'CeMRcQicwKY', titulo: 'Meditação aterramento', num: 1 },
  { id: 'EmKowsg4gTQ', titulo: 'Meditação fluidez', num: 2 },
  { id: 's_4qhcKiawc', titulo: 'Meditação discernimento', num: 3 },
  { id: 'lqwXQFczSgg', titulo: 'Meditação expansão', num: 4 },
  { id: 'DbfPegRA2iA', titulo: 'Frequência do centro — coração harmonioso', num: 5 },
  { id: '9VbxPGoGRr8', titulo: 'Meditação clareza', num: 6 },
  { id: '5NTHCJj6ScE', titulo: 'Meditação — intuição e percepção', num: 7 },
  { id: 'h2-k57du1rE', titulo: 'Frequência da criação — insight puro', num: 8 },
  { id: 'Ch0Y7cHJCCA', titulo: 'Meditação — frequência da unidade', num: 9 },
]

export default function Meditacao() {
  const [videoAtivo, setVideoAtivo] = useState<Video | null>(null)

  function tocarVideo(video: Video) {
    setVideoAtivo(video)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0D1117', paddingBottom: '80px' }}>

      {/* Header */}
      <div style={{
        background: '#0D1117',
        borderBottom: '1px solid #1C2128',
        padding: '16px',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <div style={{ fontSize: '9px', color: '#3FB950', letterSpacing: '3px', fontWeight: 500, marginBottom: '4px' }}>
          ROTINA 10X
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '16px', fontWeight: 500, color: '#E6EDF3' }}>Meditação 10x</div>
          <div style={{
            background: '#0D2B14',
            border: '1px solid #3FB950',
            borderRadius: '4px',
            padding: '2px 10px',
            fontSize: '10px',
            color: '#3FB950',
            letterSpacing: '1px',
          }}>
            {PLAYLIST.length} práticas
          </div>
        </div>
      </div>

      {/* Player */}
      <div style={{ background: '#000', width: '100%', aspectRatio: '16/9', position: 'relative' }}>
        {videoAtivo ? (
          <iframe
            key={videoAtivo.id}
            src={`https://www.youtube.com/embed/${videoAtivo.id}?autoplay=1&rel=0`}
            width="100%"
            height="100%"
            style={{ border: 'none', display: 'block' }}
            allowFullScreen
            allow="autoplay; encrypted-media"
          />
        ) : (
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              border: '2px solid #3FB950',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <div style={{
                width: 0,
                height: 0,
                borderTop: '11px solid transparent',
                borderBottom: '11px solid transparent',
                borderLeft: '18px solid #3FB950',
                marginLeft: '4px',
              }} />
            </div>
            <div style={{ fontSize: '12px', color: '#8B949E', textAlign: 'center', padding: '0 32px' }}>
              Selecione uma prática abaixo para começar
            </div>
          </div>
        )}
      </div>

      {/* Banner "reproduzindo agora" */}
      {videoAtivo && (
        <div style={{
          background: '#0D2B14',
          borderBottom: '1px solid #1A4D24',
          padding: '10px 16px',
        }}>
          <div style={{ fontSize: '9px', color: '#3FB950', letterSpacing: '2px', marginBottom: '3px' }}>
            REPRODUZINDO AGORA
          </div>
          <div style={{ fontSize: '13px', color: '#E6EDF3', fontWeight: 500 }}>
            {videoAtivo.titulo}
          </div>
        </div>
      )}

      {/* Playlist */}
      <div style={{ paddingTop: '12px' }}>
        <div style={{ fontSize: '9px', color: '#8B949E', letterSpacing: '2px', padding: '0 16px 10px' }}>
          PLAYLIST
        </div>

        {PLAYLIST.map((video, i) => {
          const ativo = videoAtivo?.id === video.id
          return (
            <button
              key={video.id}
              onClick={() => tocarVideo(video)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                background: ativo ? '#0D2B14' : 'transparent',
                border: 'none',
                borderTop: i > 0 ? '1px solid #1C2128' : 'none',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => {
                if (!ativo) (e.currentTarget as HTMLButtonElement).style.background = '#161B22'
              }}
              onMouseLeave={e => {
                if (!ativo) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'
              }}
            >
              {/* Thumbnail */}
              <div style={{
                width: '72px',
                height: '46px',
                borderRadius: '4px',
                overflow: 'hidden',
                flexShrink: 0,
                border: `1px solid ${ativo ? '#3FB950' : '#30363D'}`,
                position: 'relative',
                background: '#161B22',
              }}>
                {ativo ? (
                  // Animação de barras quando tocando
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '3px',
                  }}>
                    {[0, 0.2, 0.4].map((delay, idx) => (
                      <div
                        key={idx}
                        style={{
                          width: '3px',
                          background: '#3FB950',
                          borderRadius: '2px',
                          animation: `bar${idx % 2 === 0 ? 'A' : 'B'} 0.8s ease-in-out ${delay}s infinite`,
                        }}
                      />
                    ))}
                    <style>{`
                      @keyframes barA { 0%,100%{height:4px} 50%{height:20px} }
                      @keyframes barB { 0%,100%{height:14px} 50%{height:4px} }
                    `}</style>
                  </div>
                ) : (
                  <>
                    <img
                      src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                      alt={video.titulo}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                    />
                    {/* Ícone de play sobre a thumbnail */}
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(0,0,0,0.3)',
                    }}>
                      <div style={{
                        width: 0,
                        height: 0,
                        borderTop: '5px solid transparent',
                        borderBottom: '5px solid transparent',
                        borderLeft: '9px solid rgba(255,255,255,0.9)',
                        marginLeft: '2px',
                      }} />
                    </div>
                  </>
                )}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: '9px',
                  color: ativo ? '#3FB950' : '#8B949E',
                  letterSpacing: '1px',
                  marginBottom: '4px',
                }}>
                  PRÁTICA {String(video.num).padStart(2, '0')}
                </div>
                <div style={{
                  fontSize: '13px',
                  color: ativo ? '#3FB950' : '#E6EDF3',
                  fontWeight: ativo ? 500 : 400,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {video.titulo}
                </div>
              </div>

              {/* Indicador ativo */}
              {ativo && (
                <div style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#3FB950',
                  flexShrink: 0,
                }} />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
