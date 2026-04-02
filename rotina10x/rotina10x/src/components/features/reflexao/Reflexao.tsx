// ============================================
// ROTINA 10X — Reflexão do dia
// ============================================

import { useState } from 'react'
import type { Profile } from '../../../types'
import { corTipoDia, formatarData } from '../../../types'
import type { EstadoDia, EstadoReflexao } from '../../../hooks/useRotina10x'

interface ReflexaoProps {
  profile: Profile
  estadoDia: EstadoDia
  estadoReflexao: EstadoReflexao
  onSetReflexao: (fn: (prev: EstadoReflexao) => EstadoReflexao) => void
  onSalvar: () => Promise<void>
  onVoltar: () => void
}

export default function Reflexao({
  profile,
  estadoDia,
  estadoReflexao,
  onSetReflexao,
  onSalvar,
  onVoltar,
}: ReflexaoProps) {
  const [salvando, setSalvando] = useState(false)
  const [timerAtivo, setTimerAtivo] = useState(false)
  const [timerSegundos, setTimerSegundos] = useState(25 * 60)
  const [timerRef, setTimerRef] = useState<ReturnType<typeof setInterval> | null>(null)

  const cor = corTipoDia(estadoDia.tipo_dia)

  const PERGUNTAS = [
    'O que fiz hoje que está diretamente conectado à minha missão 10x?',
    'O que aprendi hoje que não sabia ontem?',
    'O que eu delegaria ou eliminaria se soubesse que faria 10x?',
    'Qual foi meu maior obstáculo e como superei?',
  ]

  const perguntaIndex = new Date().getDay() % PERGUNTAS.length
  const perguntaDoDia = PERGUNTAS[perguntaIndex]

  function iniciarTimer() {
    if (timerAtivo) {
      if (timerRef) clearInterval(timerRef)
      setTimerRef(null)
      setTimerAtivo(false)
      return
    }
    setTimerAtivo(true)
    const ref = setInterval(() => {
      setTimerSegundos(prev => {
        if (prev <= 1) {
          clearInterval(ref)
          setTimerAtivo(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    setTimerRef(ref)
  }

  function resetarTimer() {
    if (timerRef) clearInterval(timerRef)
    setTimerRef(null)
    setTimerAtivo(false)
    setTimerSegundos(25 * 60)
  }

  function formatarTempo(segundos: number) {
    const m = Math.floor(segundos / 60)
    const s = segundos % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  async function handleSalvar() {
    if (!estadoReflexao.ganho_do_dia.trim()) return
    setSalvando(true)
    if (timerRef) clearInterval(timerRef)
    await onSalvar()
    setSalvando(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0D1117', paddingBottom: '80px' }}>

      {/* Header */}
      <div style={{
        background: '#0D1117',
        borderBottom: '1px solid #1C2128',
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <button onClick={onVoltar} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8B949E', padding: 0 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15,18 9,12 15,6" />
          </svg>
        </button>
        <div>
          <div style={{ fontSize: '9px', color: '#3FB950', letterSpacing: '3px', fontWeight: 500 }}>REFLEXÃO DO DIA</div>
          <div style={{ fontSize: '13px', color: '#E6EDF3', textTransform: 'capitalize' }}>
            {formatarData(estadoDia.data)}
          </div>
        </div>
        <div style={{
          marginLeft: 'auto',
          background: cor.bg,
          border: `1px solid ${cor.border}`,
          borderRadius: '4px',
          padding: '3px 10px',
          fontSize: '10px',
          color: cor.text,
          fontWeight: 500,
        }}>
          {cor.label}
        </div>
      </div>

      <div style={{ padding: '16px', maxWidth: '480px', margin: '0 auto' }}>

        {/* Resumo rápido do dia */}
        <div style={{
          background: '#161B22',
          border: '1px solid #30363D',
          borderRadius: '10px',
          padding: '14px',
          marginBottom: '16px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '10px',
        }}>
          <div>
            <div style={{ fontSize: '10px', color: '#8B949E', marginBottom: '3px' }}>80/20 do dia</div>
            <div style={{ fontSize: '12px', color: estadoDia.tarefa_8020_concluida ? '#3FB950' : '#E6EDF3', fontWeight: 500 }}>
              {estadoDia.tarefa_8020_concluida ? 'Concluída' : estadoDia.tarefa_8020 ? 'Pendente' : 'Não definida'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10px', color: '#8B949E', marginBottom: '3px' }}>Hábitos</div>
            <div style={{ fontSize: '12px', color: '#E6EDF3', fontWeight: 500 }}>
              {estadoDia.checklist_itens.filter(i => i.concluido).length}/{estadoDia.checklist_itens.length} — {estadoDia.progresso_pct}%
            </div>
          </div>
        </div>

        {/* Timer Pomodoro */}
        <div style={{
          background: '#161B22',
          border: '1px solid #30363D',
          borderRadius: '10px',
          padding: '14px',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '1px', marginBottom: '4px' }}>MODO FOCO</div>
            <div style={{ fontSize: '24px', fontWeight: 500, color: timerAtivo ? '#3FB950' : '#E6EDF3', fontFamily: 'monospace' }}>
              {formatarTempo(timerSegundos)}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={iniciarTimer}
              style={{
                background: timerAtivo ? '#2D1F00' : '#0D2B14',
                border: `1px solid ${timerAtivo ? '#F59E0B' : '#3FB950'}`,
                borderRadius: '6px',
                padding: '8px 14px',
                color: timerAtivo ? '#F59E0B' : '#3FB950',
                fontSize: '12px',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              {timerAtivo ? 'PAUSAR' : 'INICIAR'}
            </button>
            <button
              onClick={resetarTimer}
              style={{
                background: '#161B22',
                border: '1px solid #30363D',
                borderRadius: '6px',
                padding: '8px 10px',
                color: '#8B949E',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              ↺
            </button>
          </div>
        </div>

        {/* Pergunta de intenção do dia */}
        <div style={{
          background: '#0D2B14',
          border: '1px solid #1A4D24',
          borderLeft: '3px solid #3FB950',
          borderRadius: '0 8px 8px 0',
          padding: '12px 14px',
          marginBottom: '16px',
        }}>
          <div style={{ fontSize: '10px', color: '#3FB950', letterSpacing: '1px', marginBottom: '6px' }}>REFLEXÃO DE HOJE</div>
          <div style={{ fontSize: '13px', color: '#E6EDF3', fontStyle: 'italic', lineHeight: 1.6 }}>
            {perguntaDoDia}
          </div>
        </div>

        {/* Ganho do dia */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>
            GANHO DO DIA — O QUE CONQUISTEI? *
          </label>
          <textarea
            value={estadoReflexao.ganho_do_dia}
            onChange={e => onSetReflexao(prev => ({ ...prev, ganho_do_dia: e.target.value }))}
            placeholder="Qual foi seu maior ganho hoje? Não importa o tamanho — o que avançou?"
            rows={3}
            style={{
              width: '100%',
              background: '#161B22',
              border: estadoReflexao.ganho_do_dia ? '1px solid #3FB950' : '1px solid #30363D',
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

        {/* Nota de energia */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <label style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '2px' }}>
              ENERGIA DO DIA
            </label>
            <div style={{
              background: '#0D2B14',
              border: '1px solid #3FB950',
              borderRadius: '4px',
              padding: '2px 10px',
              fontSize: '14px',
              fontWeight: 500,
              color: '#3FB950',
            }}>
              {estadoReflexao.nota_energia}/10
            </div>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={estadoReflexao.nota_energia}
            onChange={e => onSetReflexao(prev => ({ ...prev, nota_energia: Number(e.target.value) }))}
            style={{ width: '100%', accentColor: '#3FB950', cursor: 'pointer' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
            <span style={{ fontSize: '10px', color: '#8B949E' }}>Esgotado</span>
            <span style={{ fontSize: '10px', color: '#8B949E' }}>Energizado</span>
          </div>
        </div>

        {/* Intenção para amanhã */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>
            INTENÇÃO PARA AMANHÃ (opcional)
          </label>
          <input
            type="text"
            value={estadoReflexao.intencao_amanha}
            onChange={e => onSetReflexao(prev => ({ ...prev, intencao_amanha: e.target.value }))}
            placeholder="Qual será seu 80/20 de amanhã?"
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

        {/* Botão salvar */}
        <button
          onClick={handleSalvar}
          disabled={!estadoReflexao.ganho_do_dia.trim() || salvando}
          style={{
            width: '100%',
            padding: '14px',
            background: estadoReflexao.ganho_do_dia.trim() ? '#3FB950' : '#1C2128',
            border: 'none',
            borderRadius: '8px',
            color: estadoReflexao.ganho_do_dia.trim() ? '#0D1117' : '#8B949E',
            fontSize: '14px',
            fontWeight: 500,
            cursor: estadoReflexao.ganho_do_dia.trim() ? 'pointer' : 'not-allowed',
            letterSpacing: '1px',
            transition: 'all 0.2s',
          }}
        >
          {salvando ? 'SALVANDO...' : 'SALVAR DIA E VER RESULTADO →'}
        </button>
      </div>
    </div>
  )
}
