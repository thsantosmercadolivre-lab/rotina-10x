// ============================================
// ROTINA 10X — Card Resultado do Dia
// ============================================

import type { DailyEntry, Profile } from '../../../types'
import { corTipoDia, corScore, formatarData } from '../../../types'

interface ResultadoProps {
  entrada: DailyEntry
  profile: Profile
  onAvancar: () => void
  onVerHistorico: () => void
}

const MENSAGENS: Record<string, string[]> = {
  A: [
    'Missão cumprida. Dia de elite.',
    'Isso é o que separa quem fala de quem faz.',
    'Exatamente assim se chega ao 10x.',
    'Performance máxima. Sem desculpas.',
  ],
  B: [
    'Bom dia. Continue avançando.',
    'Progresso real. Amanhã vai além.',
    'Consistência é o segredo do 10x.',
    'Cada dia conta. Você está no caminho.',
  ],
  C: [
    'Nem todo dia é perfeito. O que importa é voltar.',
    'O streak continua. Não desista.',
    'Reflexão honesta já é um ganho.',
    'Amanhã é uma nova missão.',
  ],
  D: [
    'Dia difícil. O importante é ter registrado.',
    'Consciência é o primeiro passo da mudança.',
    'Amanhã você recomeça. Todo dia é um novo desafio.',
    'Registrar os dias difíceis também é 10x.',
  ],
}

export default function Resultado({ entrada, profile, onAvancar, onVerHistorico }: ResultadoProps) {
  const cor = corScore(entrada.score_letra)
  const corDia = corTipoDia(entrada.tipo_dia)
  const feitos = entrada.checklist_itens.filter((i: { concluido: boolean }) => i.concluido).length
  const total = entrada.checklist_itens.length

  const mensagemIdx = new Date().getSeconds() % MENSAGENS[entrada.score_letra].length
  const mensagem = MENSAGENS[entrada.score_letra][mensagemIdx]

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0D1117',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      paddingBottom: '100px',
    }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>

        {/* Score principal */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ fontSize: '10px', color: '#3FB950', letterSpacing: '3px', fontWeight: 500, marginBottom: '16px' }}>
            DIA {profile.streak_atual} SALVO
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '12px' }}>
            {/* Círculo do Score */}
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              border: `2px solid ${cor.border}`,
              background: cor.bg,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <div style={{ fontSize: '32px', fontWeight: 500, color: cor.text, lineHeight: 1 }}>
                {entrada.score_letra}
              </div>
              <div style={{ fontSize: '9px', color: cor.text + '99', letterSpacing: '1px' }}>SCORE</div>
            </div>

            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '16px', fontWeight: 500, color: '#E6EDF3', marginBottom: '4px' }}>
                {mensagem}
              </div>
              <div style={{ fontSize: '12px', color: '#8B949E' }}>
                {formatarData(entrada.data)}
              </div>
              <div style={{ display: 'flex', gap: '6px', marginTop: '6px', alignItems: 'center' }}>
                <div style={{
                  background: corDia.bg,
                  border: `1px solid ${corDia.border}`,
                  borderRadius: '3px',
                  padding: '1px 8px',
                  fontSize: '10px',
                  color: corDia.text,
                }}>
                  {corDia.label}
                </div>
                <div style={{ fontSize: '11px', color: '#8B949E' }}>
                  {entrada.progresso_pct}% concluído
                </div>
              </div>
            </div>
          </div>

          {/* Barra de progresso */}
          <div style={{ background: '#21262D', borderRadius: '20px', height: '6px', marginBottom: '4px' }}>
            <div style={{
              background: cor.border,
              width: `${entrada.score_valor}%`,
              height: '6px',
              borderRadius: '20px',
              transition: 'width 0.8s ease',
            }} />
          </div>
          <div style={{ fontSize: '11px', color: '#8B949E' }}>Score {entrada.score_valor}/100</div>
        </div>

        {/* Métricas */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '8px',
          marginBottom: '16px',
        }}>
          <div style={{
            background: '#161B22',
            border: `1px solid ${entrada.tarefa_8020_concluida ? '#1A4D24' : '#30363D'}`,
            borderRadius: '8px',
            padding: '12px',
          }}>
            <div style={{ fontSize: '10px', color: '#8B949E', marginBottom: '4px' }}>80/20 concluído</div>
            <div style={{ fontSize: '15px', fontWeight: 500, color: entrada.tarefa_8020_concluida ? '#3FB950' : '#F87171' }}>
              {entrada.tarefa_8020_concluida ? 'Sim' : 'Não'}
            </div>
          </div>

          <div style={{ background: '#161B22', border: '1px solid #30363D', borderRadius: '8px', padding: '12px' }}>
            <div style={{ fontSize: '10px', color: '#8B949E', marginBottom: '4px' }}>Energia do dia</div>
            <div style={{ fontSize: '15px', fontWeight: 500, color: '#3FB950' }}>
              {entrada.nota_energia}/10
            </div>
          </div>

          <div style={{ background: '#161B22', border: '1px solid #30363D', borderRadius: '8px', padding: '12px' }}>
            <div style={{ fontSize: '10px', color: '#8B949E', marginBottom: '4px' }}>Hábitos feitos</div>
            <div style={{ fontSize: '15px', fontWeight: 500, color: '#E6EDF3' }}>
              {feitos} de {total}
            </div>
          </div>

          <div style={{ background: '#161B22', border: '1px solid #30363D', borderRadius: '8px', padding: '12px' }}>
            <div style={{ fontSize: '10px', color: '#8B949E', marginBottom: '4px' }}>Streak atual</div>
            <div style={{ fontSize: '15px', fontWeight: 500, color: '#3FB950' }}>
              {profile.streak_atual} dias
            </div>
          </div>
        </div>

        {/* Ganho do dia */}
        <div style={{
          background: '#0D2B14',
          border: '1px solid #1A4D24',
          borderRadius: '10px',
          padding: '14px',
          marginBottom: '16px',
        }}>
          <div style={{ fontSize: '10px', color: '#3FB950', letterSpacing: '1px', marginBottom: '6px' }}>
            GANHO REGISTRADO
          </div>
          <div style={{ fontSize: '13px', color: '#E6EDF3', fontStyle: 'italic', lineHeight: 1.6 }}>
            "{entrada.ganho_do_dia}"
          </div>
        </div>

        {/* Intenção amanhã */}
        {entrada.intencao_amanha && (
          <div style={{
            background: '#161B22',
            border: '1px solid #30363D',
            borderRadius: '10px',
            padding: '12px 14px',
            marginBottom: '24px',
          }}>
            <div style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '1px', marginBottom: '4px' }}>
              AMANHÃ
            </div>
            <div style={{ fontSize: '13px', color: '#E6EDF3' }}>{entrada.intencao_amanha}</div>
          </div>
        )}

        {/* Botões */}
        <button
          onClick={onAvancar}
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
            marginBottom: '10px',
          }}
        >
          INICIAR PRÓXIMO DIA →
        </button>

        <button
          onClick={onVerHistorico}
          style={{
            width: '100%',
            padding: '12px',
            background: 'none',
            border: '1px solid #30363D',
            borderRadius: '8px',
            color: '#8B949E',
            fontSize: '13px',
            cursor: 'pointer',
            letterSpacing: '1px',
          }}
        >
          VER HISTÓRICO
        </button>
      </div>
    </div>
  )
}
