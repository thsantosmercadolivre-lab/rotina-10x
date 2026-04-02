// ============================================
// ROTINA 10X — Home (tela principal)
// ============================================

import { useState } from 'react'
import type { Profile, TipoDia } from '../../../types'
import { corTipoDia, citacaoDoDia, formatarData, hoje } from '../../../types'
import type { EstadoDia } from '../../../hooks/useRotina10x'

interface HomeProps {
  profile: Profile
  estadoDia: EstadoDia
  onAtualizarTipoDia: (tipo: TipoDia) => void
  onToggleChecklist: (id: string) => void
  onSetEstadoDia: (fn: (prev: EstadoDia) => EstadoDia) => void
  onIrReflexao: () => void
}

export default function Home({
  profile,
  estadoDia,
  onAtualizarTipoDia,
  onToggleChecklist,
  onSetEstadoDia,
  onIrReflexao,
}: HomeProps) {
  const [expandindoChecklist, setExpandindoChecklist] = useState(false)
  const citacao = citacaoDoDia(estadoDia.data)
  const dataFormatada = formatarData(estadoDia.data)
  const isHoje = estadoDia.data === hoje()

  const tipos: TipoDia[] = ['focus', 'buffer', 'free']

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0D1117',
      paddingBottom: '80px',
    }}>

      {/* Header — Missão 10x */}
      <div style={{
        background: '#0D1117',
        borderBottom: '1px solid #1C2128',
        padding: '16px',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <div style={{ fontSize: '9px', color: '#3FB950', letterSpacing: '3px', fontWeight: 500, marginBottom: '4px' }}>
          MISSÃO 10X
        </div>
        <div style={{ fontSize: '14px', color: '#E6EDF3', fontWeight: 500, lineHeight: 1.4 }}>
          {profile.missao_10x || 'Defina sua missão 10x em Configurações'}
        </div>
        {profile.prazo_missao && (
          <div style={{ fontSize: '11px', color: '#8B949E', marginTop: '4px' }}>
            Prazo: {new Date(profile.prazo_missao + 'T12:00:00').toLocaleDateString('pt-BR')}
          </div>
        )}
      </div>

      <div style={{ padding: '16px', maxWidth: '480px', margin: '0 auto' }}>

        {/* Data + Streak */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <div style={{ fontSize: '13px', color: '#E6EDF3', fontWeight: 500, textTransform: 'capitalize' }}>
              {dataFormatada}
            </div>
            {!isHoje && (
              <div style={{ fontSize: '11px', color: '#F59E0B', marginTop: '2px' }}>
                Editando dia anterior
              </div>
            )}
          </div>
          <div style={{
            background: '#0D2B14',
            border: '1px solid #3FB950',
            borderRadius: '6px',
            padding: '4px 12px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '16px', fontWeight: 500, color: '#3FB950' }}>{profile.streak_atual}</div>
            <div style={{ fontSize: '9px', color: '#3FB95099', letterSpacing: '1px' }}>STREAK</div>
          </div>
        </div>

        {/* Tipo do Dia */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '2px', marginBottom: '8px' }}>
            TIPO DO DIA
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {tipos.map(tipo => {
              const cor = corTipoDia(tipo)
              const ativo = estadoDia.tipo_dia === tipo
              return (
                <button
                  key={tipo}
                  onClick={() => onAtualizarTipoDia(tipo)}
                  style={{
                    padding: '10px 4px',
                    background: ativo ? cor.bg : '#161B22',
                    border: ativo ? `1px solid ${cor.border}` : '1px solid #30363D',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.2s',
                  }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 500, color: ativo ? cor.text : '#8B949E' }}>
                    {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
                  </div>
                  <div style={{ fontSize: '10px', color: ativo ? cor.text + '99' : '#30363D', marginTop: '2px' }}>
                    {tipo === 'focus' ? 'Alto impacto' : tipo === 'buffer' ? 'Preparação' : 'Recarga'}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Campo 80/20 */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '2px', marginBottom: '8px' }}>
            80/20 DO DIA — 1 TAREFA DE MÁXIMO IMPACTO
          </div>
          <div style={{
            background: '#161B22',
            border: estadoDia.tarefa_8020 ? '1px solid #3FB950' : '1px solid #30363D',
            borderRadius: '8px',
            padding: '12px',
          }}>
            <textarea
              value={estadoDia.tarefa_8020}
              onChange={e => onSetEstadoDia(prev => ({ ...prev, tarefa_8020: e.target.value }))}
              placeholder="Qual é a tarefa que, se concluída hoje, fará mais diferença para sua missão 10x?"
              rows={2}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                color: '#E6EDF3',
                fontSize: '14px',
                resize: 'none',
                outline: 'none',
                lineHeight: 1.5,
              }}
            />
            {estadoDia.tarefa_8020 && (
              <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={() => onSetEstadoDia(prev => ({ ...prev, tarefa_8020_concluida: !prev.tarefa_8020_concluida }))}
                  style={{
                    width: '20px',
                    height: '20px',
                    background: estadoDia.tarefa_8020_concluida ? '#3FB950' : '#0D2B14',
                    border: '1px solid #3FB950',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {estadoDia.tarefa_8020_concluida && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0D1117" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20,6 9,17 4,12" />
                    </svg>
                  )}
                </button>
                <span style={{ fontSize: '12px', color: estadoDia.tarefa_8020_concluida ? '#3FB950' : '#8B949E' }}>
                  {estadoDia.tarefa_8020_concluida ? 'Concluída!' : 'Marcar como concluída'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Barra de Progresso */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <div style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '2px' }}>CHECKLIST DO DIA</div>
            <div style={{ fontSize: '12px', color: '#3FB950', fontWeight: 500 }}>{estadoDia.progresso_pct}%</div>
          </div>
          <div style={{ background: '#21262D', borderRadius: '20px', height: '6px', marginBottom: '12px' }}>
            <div style={{
              background: '#3FB950',
              width: `${estadoDia.progresso_pct}%`,
              height: '6px',
              borderRadius: '20px',
              transition: 'width 0.3s ease',
            }} />
          </div>

          {/* Itens do checklist */}
          <div style={{
            background: '#161B22',
            border: '1px solid #30363D',
            borderRadius: '8px',
            overflow: 'hidden',
          }}>
            {estadoDia.checklist_itens.slice(0, expandindoChecklist ? undefined : 3).map((item, i) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px',
                  borderBottom: i < estadoDia.checklist_itens.length - 1 ? '1px solid #21262D' : 'none',
                  cursor: 'pointer',
                }}
                onClick={() => onToggleChecklist(item.id)}
              >
                <div style={{
                  width: '18px',
                  height: '18px',
                  background: item.concluido ? '#3FB950' : '#0D2B14',
                  border: '1px solid #3FB950',
                  borderRadius: '3px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                }}>
                  {item.concluido && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0D1117" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20,6 9,17 4,12" />
                    </svg>
                  )}
                </div>
                <span style={{
                  fontSize: '13px',
                  color: item.concluido ? '#3FB950' : '#E6EDF3',
                  textDecoration: item.concluido ? 'line-through' : 'none',
                  opacity: item.concluido ? 0.7 : 1,
                  flex: 1,
                }}>
                  {item.texto}
                </span>
              </div>
            ))}

            {estadoDia.checklist_itens.length > 3 && (
              <button
                onClick={() => setExpandindoChecklist(!expandindoChecklist)}
                style={{
                  width: '100%',
                  padding: '10px',
                  background: 'none',
                  border: 'none',
                  borderTop: '1px solid #21262D',
                  color: '#8B949E',
                  fontSize: '12px',
                  cursor: 'pointer',
                  letterSpacing: '1px',
                }}
              >
                {expandindoChecklist
                  ? 'VER MENOS ↑'
                  : `VER MAIS ${estadoDia.checklist_itens.length - 3} HÁBITOS ↓`}
              </button>
            )}
          </div>
        </div>

        {/* Citação do dia */}
        <div style={{
          background: '#0D2B14',
          border: '1px solid #1A4D24',
          borderLeft: '3px solid #3FB950',
          borderRadius: '0 8px 8px 0',
          padding: '12px 14px',
          marginBottom: '24px',
        }}>
          <div style={{ fontSize: '12px', color: '#E6EDF3', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '6px' }}>
            "{citacao.texto}"
          </div>
          <div style={{ fontSize: '10px', color: '#3FB950', letterSpacing: '1px' }}>
            — {citacao.autor}
          </div>
        </div>

        {/* Botão ir para reflexão */}
        <button
          onClick={onIrReflexao}
          style={{
            width: '100%',
            padding: '14px',
            background: '#0D1117',
            border: '1px solid #3FB950',
            borderRadius: '8px',
            color: '#3FB950',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            letterSpacing: '1px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
          REGISTRAR REFLEXÃO DO DIA
        </button>
      </div>
    </div>
  )
}
