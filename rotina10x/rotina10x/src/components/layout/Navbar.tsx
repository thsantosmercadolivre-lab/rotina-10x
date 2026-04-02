// ============================================
// ROTINA 10X — Navbar inferior (com Meditação)
// ============================================

import type { Tela } from '../../hooks/useRotina10x'

interface NavbarProps {
  telaAtual: Tela
  onNavegar: (tela: Tela) => void
  streak: number
}

const NAV_ITEMS = [
  {
    tela: 'home' as Tela,
    label: 'Hoje',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>`,
  },
  {
    tela: 'reflexao' as Tela,
    label: 'Reflexão',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
  },
  {
    tela: 'meditacao' as Tela,
    label: 'Meditação',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3"/><path d="M6.5 21c0-4 2.5-7 5.5-7s5.5 3 5.5 7"/><path d="M3 21h18"/><path d="M12 12v2"/></svg>`,
  },
  {
    tela: 'historico' as Tela,
    label: 'Histórico',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  },
  {
    tela: 'config' as Tela,
    label: 'Config',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  },
]

export default function Navbar({ telaAtual, onNavegar, streak }: NavbarProps) {
  const telasVisiveis: Tela[] = ['home', 'reflexao', 'meditacao', 'historico', 'missao', 'config', 'resultado']
  if (!telasVisiveis.includes(telaAtual)) return null

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      background: '#0D1117',
      borderTop: '1px solid #1C2128',
      padding: '6px 0 max(6px, env(safe-area-inset-bottom))',
      zIndex: 100,
    }}>
      {streak > 0 && (
        <div style={{
          position: 'absolute',
          top: '-26px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#0D2B14',
          border: '1px solid #3FB950',
          borderRadius: '20px',
          padding: '2px 12px',
          fontSize: '10px',
          color: '#3FB950',
          fontWeight: 500,
          letterSpacing: '1px',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}>
          {streak} dias de streak
        </div>
      )}
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        maxWidth: '480px',
        margin: '0 auto',
        padding: '0 4px',
      }}>
        {NAV_ITEMS.map(item => {
          const ativo = telaAtual === item.tela
          return (
            <button
              key={item.tela}
              onClick={() => onNavegar(item.tela)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px',
                padding: '4px 6px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: ativo ? '#3FB950' : '#8B949E',
                transition: 'color 0.2s',
                flex: 1,
              }}
            >
              <span
                style={{ display: 'block', width: '20px', height: '20px' }}
                dangerouslySetInnerHTML={{ __html: item.icon }}
              />
              <span style={{
                fontSize: '9px',
                letterSpacing: '0.3px',
                fontWeight: ativo ? 500 : 400,
                whiteSpace: 'nowrap',
              }}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
