// ============================================
// ROTINA 10X — Onboarding
// ============================================

import { useState } from 'react'

interface OnboardingProps {
  onConcluir: (dados: {
    missao_10x: string
    prazo_missao: string
    por_que_10x: string
  }) => void
}

const PASSOS = [
  {
    titulo: 'Bem-vindo ao Rotina 10x',
    subtitulo: 'O desafio diário baseado no método de Dan Sullivan',
    descricao: 'Cada dia você define sua tarefa de maior impacto, acompanha seus hábitos e registra seu ganho. Em 10x, qualidade vence quantidade — sempre.',
    tipo: 'intro',
  },
  {
    titulo: 'Os 3 tipos de dia',
    subtitulo: 'Cada dia tem um propósito diferente',
    tipo: 'tipos',
  },
  {
    titulo: 'Sua Missão 10x',
    subtitulo: 'Qual é a sua grande meta nos próximos anos?',
    tipo: 'missao',
  },
]

export default function Onboarding({ onConcluir }: OnboardingProps) {
  const [passo, setPasso] = useState(0)
  const [missao, setMissao] = useState('')
  const [prazo, setPrazo] = useState('')
  const [porQue, setPorQue] = useState('')
  const [salvando, setSalvando] = useState(false)

  async function handleConcluir() {
    if (!missao.trim()) return
    setSalvando(true)
    await onConcluir({ missao_10x: missao, prazo_missao: prazo, por_que_10x: porQue })
    setSalvando(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0D1117',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
    }}>
      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '48px' }}>
        {PASSOS.map((_, i) => (
          <div key={i} style={{
            width: i === passo ? '24px' : '8px',
            height: '8px',
            borderRadius: '4px',
            background: i <= passo ? '#3FB950' : '#30363D',
            transition: 'all 0.3s',
          }} />
        ))}
      </div>

      <div style={{ width: '100%', maxWidth: '400px' }}>

        {/* Passo 0 — Intro */}
        {passo === 0 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '11px',
              color: '#3FB950',
              letterSpacing: '3px',
              fontWeight: 500,
              marginBottom: '16px',
            }}>
              ROTINA 10X
            </div>
            <h1 style={{ fontSize: '28px', fontWeight: 500, color: '#E6EDF3', marginBottom: '12px', lineHeight: 1.3 }}>
              {PASSOS[0].titulo}
            </h1>
            <p style={{ fontSize: '14px', color: '#8B949E', lineHeight: 1.7, marginBottom: '32px' }}>
              {PASSOS[0].descricao}
            </p>
            <div style={{
              background: '#161B22',
              border: '1px solid #30363D',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '32px',
              textAlign: 'left',
            }}>
              <div style={{ fontSize: '11px', color: '#3FB950', letterSpacing: '1px', marginBottom: '12px' }}>
                O QUE VOCÊ VAI FAZER TODO DIA
              </div>
              {[
                'Definir o tipo do dia — Focus, Buffer ou Free',
                'Registrar sua tarefa de 80/20',
                'Marcar seus hábitos do dia',
                'Anotar seu ganho no fim do dia',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div style={{
                    width: '18px',
                    height: '18px',
                    background: '#0D2B14',
                    border: '1px solid #3FB950',
                    borderRadius: '3px',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: '1px',
                  }}>
                    <div style={{ width: '8px', height: '8px', background: '#3FB950', borderRadius: '1px' }} />
                  </div>
                  <span style={{ fontSize: '13px', color: '#E6EDF3' }}>{item}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setPasso(1)}
              style={{
                width: '100%',
                padding: '14px',
                background: '#3FB950',
                border: 'none',
                borderRadius: '8px',
                color: '#0D1117',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                letterSpacing: '1px',
              }}
            >
              COMEÇAR →
            </button>
          </div>
        )}

        {/* Passo 1 — Tipos de dia */}
        {passo === 1 && (
          <div>
            <div style={{ fontSize: '11px', color: '#3FB950', letterSpacing: '3px', fontWeight: 500, marginBottom: '16px', textAlign: 'center' }}>
              PASSO 1 DE 2
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: 500, color: '#E6EDF3', marginBottom: '8px', textAlign: 'center' }}>
              {PASSOS[1].titulo}
            </h2>
            <p style={{ fontSize: '13px', color: '#8B949E', marginBottom: '24px', textAlign: 'center' }}>
              {PASSOS[1].subtitulo}
            </p>

            {[
              {
                tipo: 'Focus Day',
                cor: '#3FB950',
                bg: '#0D2B14',
                border: '#1A4D24',
                desc: '80% do tempo nas suas atividades de maior impacto. Sem reuniões desnecessárias. Foco total no que só você faz.',
              },
              {
                tipo: 'Buffer Day',
                cor: '#F59E0B',
                bg: '#2D1F00',
                border: '#4D3500',
                desc: 'Dia de preparação — emails, reuniões, delegação, planejamento. O backstage que faz os Focus Days funcionarem.',
              },
              {
                tipo: 'Free Day',
                cor: '#60A5FA',
                bg: '#0D1F3D',
                border: '#1A3D6B',
                desc: 'Zero trabalho. Recarga total. Sullivan prova: quem respeita os Free Days toma melhores decisões e cresce mais rápido.',
              },
            ].map(item => (
              <div key={item.tipo} style={{
                background: item.bg,
                border: `1px solid ${item.border}`,
                borderRadius: '10px',
                padding: '14px',
                marginBottom: '10px',
              }}>
                <div style={{ fontSize: '11px', color: item.cor, fontWeight: 500, letterSpacing: '1px', marginBottom: '6px' }}>
                  {item.tipo.toUpperCase()}
                </div>
                <p style={{ fontSize: '13px', color: '#E6EDF3', margin: 0, lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}

            <button
              onClick={() => setPasso(2)}
              style={{
                width: '100%',
                padding: '14px',
                background: '#3FB950',
                border: 'none',
                borderRadius: '8px',
                color: '#0D1117',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                letterSpacing: '1px',
                marginTop: '16px',
              }}
            >
              ENTENDI →
            </button>
          </div>
        )}

        {/* Passo 2 — Missao */}
        {passo === 2 && (
          <div>
            <div style={{ fontSize: '11px', color: '#3FB950', letterSpacing: '3px', fontWeight: 500, marginBottom: '16px', textAlign: 'center' }}>
              PASSO 2 DE 2
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: 500, color: '#E6EDF3', marginBottom: '8px', textAlign: 'center' }}>
              {PASSOS[2].titulo}
            </h2>
            <p style={{ fontSize: '13px', color: '#8B949E', marginBottom: '24px', textAlign: 'center' }}>
              Não pense pequeno. O que seria transformador para você em 4 anos?
            </p>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '11px', color: '#3FB950', letterSpacing: '1px', display: 'block', marginBottom: '8px' }}>
                MINHA MISSÃO 10X *
              </label>
              <textarea
                value={missao}
                onChange={e => setMissao(e.target.value)}
                placeholder="Ex: Construir um negócio que gere R$ 1M/ano enquanto trabalho 4 dias por semana..."
                rows={3}
                style={{
                  width: '100%',
                  background: '#161B22',
                  border: missao ? '1px solid #3FB950' : '1px solid #30363D',
                  borderRadius: '8px',
                  padding: '12px',
                  color: '#E6EDF3',
                  fontSize: '14px',
                  resize: 'none',
                  outline: 'none',
                  boxSizing: 'border-box',
                  lineHeight: 1.5,
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '11px', color: '#8B949E', letterSpacing: '1px', display: 'block', marginBottom: '8px' }}>
                PRAZO (opcional)
              </label>
              <input
                type="date"
                value={prazo}
                onChange={e => setPrazo(e.target.value)}
                min="2026-01-01"
                max="2029-12-31"
                style={{
                  width: '100%',
                  background: '#161B22',
                  border: '1px solid #30363D',
                  borderRadius: '8px',
                  padding: '12px',
                  color: '#E6EDF3',
                  fontSize: '14px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '11px', color: '#8B949E', letterSpacing: '1px', display: 'block', marginBottom: '8px' }}>
                POR QUE ISSO É 10X E NÃO 2X? (opcional)
              </label>
              <textarea
                value={porQue}
                onChange={e => setPorQue(e.target.value)}
                placeholder="O que torna essa meta verdadeiramente transformadora?"
                rows={2}
                style={{
                  width: '100%',
                  background: '#161B22',
                  border: '1px solid #30363D',
                  borderRadius: '8px',
                  padding: '12px',
                  color: '#E6EDF3',
                  fontSize: '14px',
                  resize: 'none',
                  outline: 'none',
                  boxSizing: 'border-box',
                  lineHeight: 1.5,
                }}
              />
            </div>

            <button
              onClick={handleConcluir}
              disabled={!missao.trim() || salvando}
              style={{
                width: '100%',
                padding: '14px',
                background: missao.trim() ? '#3FB950' : '#1C2128',
                border: 'none',
                borderRadius: '8px',
                color: missao.trim() ? '#0D1117' : '#8B949E',
                fontSize: '14px',
                fontWeight: 500,
                cursor: missao.trim() ? 'pointer' : 'not-allowed',
                letterSpacing: '1px',
                transition: 'all 0.2s',
              }}
            >
              {salvando ? 'INICIANDO...' : 'INICIAR DESAFIO →'}
            </button>

            <button
              onClick={() => setPasso(1)}
              style={{
                width: '100%',
                padding: '12px',
                background: 'none',
                border: 'none',
                color: '#8B949E',
                fontSize: '13px',
                cursor: 'pointer',
                marginTop: '8px',
              }}
            >
              ← voltar
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
