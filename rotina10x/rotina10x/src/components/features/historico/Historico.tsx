// ============================================
// ROTINA 10X — Histórico com Calendário
// ============================================

import { useState, useEffect } from 'react'
import type { DailyEntry, Profile } from '../../../types'
import { corTipoDia, corScore, formatarData, CALENDARIO_INICIO, CALENDARIO_FIM, hoje } from '../../../types'
import { getEntradasDoMes } from '../../../lib/supabase'

interface HistoricoProps {
  profile: Profile
  todasEntradas: DailyEntry[]
  onEditar: (entrada: DailyEntry) => void
  onRemover: (id: string) => Promise<boolean>
  onCarregar: () => Promise<void>
}

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

const DIAS_SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

export default function Historico({ profile, todasEntradas, onEditar, onRemover, onCarregar }: HistoricoProps) {
  const hoje_str = hoje()
  const dataHoje = new Date()

  const [anoAtivo, setAnoAtivo] = useState(dataHoje.getFullYear())
  const [mesAtivo, setMesAtivo] = useState(dataHoje.getMonth() + 1)
  const [entradasMes, setEntradasMes] = useState<DailyEntry[]>([])
  const [visao, setVisao] = useState<'calendario' | 'lista'>('calendario')
  const [removendoId, setRemovendoId] = useState<string | null>(null)
  const [confirmandoId, setConfirmandoId] = useState<string | null>(null)
  const [carregandoMes, setCarregandoMes] = useState(false)

  useEffect(() => {
    onCarregar()
  }, [])

  useEffect(() => {
    carregarMes()
  }, [anoAtivo, mesAtivo])

  async function carregarMes() {
    setCarregandoMes(true)
    const entries = await getEntradasDoMes(profile.id, anoAtivo, mesAtivo)
    setEntradasMes(entries)
    setCarregandoMes(false)
  }

  function navegarMes(direcao: number) {
    let novoMes = mesAtivo + direcao
    let novoAno = anoAtivo
    if (novoMes > 12) { novoMes = 1; novoAno++ }
    if (novoMes < 1) { novoMes = 12; novoAno-- }

    const inicio = new Date(CALENDARIO_INICIO)
    const fim = new Date(CALENDARIO_FIM)
    const novaData = new Date(novoAno, novoMes - 1, 1)
    if (novaData < inicio || novaData > fim) return

    setMesAtivo(novoMes)
    setAnoAtivo(novoAno)
  }

  function getDiasDoMes() {
    const primeiroDia = new Date(anoAtivo, mesAtivo - 1, 1)
    const ultimoDia = new Date(anoAtivo, mesAtivo, 0)
    const diaDaSemana = primeiroDia.getDay()
    const totalDias = ultimoDia.getDate()
    return { diaDaSemana, totalDias }
  }

  function getEntradaParaDia(dia: number): DailyEntry | null {
    const dataStr = `${anoAtivo}-${String(mesAtivo).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
    return entradasMes.find(e => e.data === dataStr) || null
  }

  function getEstiloDia(dia: number) {
    const dataStr = `${anoAtivo}-${String(mesAtivo).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
    const isHoje = dataStr === hoje_str
    const isFuturo = dataStr > hoje_str
    const entrada = getEntradaParaDia(dia)

    if (isHoje) return { bg: '#3FB950', border: '#3FB950', text: '#0D1117', fw: 500 }
    if (isFuturo) return { bg: '#161B22', border: '#30363D', text: '#30363D', fw: 400, dashed: true, opacity: 0.4 }
    if (entrada && entrada.ganho_do_dia) {
      const completo = entrada.progresso_pct >= 80
      return completo
        ? { bg: '#0D2B14', border: '#3FB950', text: '#3FB950', fw: 400 }
        : { bg: '#0D2B14', border: '#1A4D24', text: '#3FB950', fw: 400, opacity: 0.6 }
    }
    return { bg: '#161B22', border: '#30363D', text: '#8B949E', fw: 400 }
  }

  async function handleRemover(id: string) {
    setRemovendoId(id)
    await onRemover(id)
    setConfirmandoId(null)
    setRemovendoId(null)
    await carregarMes()
  }

  const { diaDaSemana, totalDias } = getDiasDoMes()
  const celulasVazias = Array(diaDaSemana).fill(null)
  const dias = Array.from({ length: totalDias }, (_, i) => i + 1)

  // Stats do mês
  const totalSalvos = entradasMes.filter(e => e.ganho_do_dia).length
  const mediaEnergia = entradasMes.length > 0
    ? Math.round(entradasMes.reduce((acc, e) => acc + (e.nota_energia || 0), 0) / entradasMes.length)
    : 0

  return (
    <div style={{ minHeight: '100vh', background: '#0D1117', paddingBottom: '80px' }}>

      {/* Header */}
      <div style={{ background: '#0D1117', borderBottom: '1px solid #1C2128', padding: '16px' }}>
        <div style={{ fontSize: '9px', color: '#3FB950', letterSpacing: '3px', fontWeight: 500, marginBottom: '4px' }}>
          HISTÓRICO
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '16px', color: '#E6EDF3', fontWeight: 500 }}>
            {todasEntradas.length} dias registrados
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => setVisao('calendario')}
              style={{
                padding: '5px 12px',
                background: visao === 'calendario' ? '#0D2B14' : '#161B22',
                border: visao === 'calendario' ? '1px solid #3FB950' : '1px solid #30363D',
                borderRadius: '4px',
                color: visao === 'calendario' ? '#3FB950' : '#8B949E',
                fontSize: '11px',
                cursor: 'pointer',
              }}
            >
              Cal
            </button>
            <button
              onClick={() => setVisao('lista')}
              style={{
                padding: '5px 12px',
                background: visao === 'lista' ? '#0D2B14' : '#161B22',
                border: visao === 'lista' ? '1px solid #3FB950' : '1px solid #30363D',
                borderRadius: '4px',
                color: visao === 'lista' ? '#3FB950' : '#8B949E',
                fontSize: '11px',
                cursor: 'pointer',
              }}
            >
              Lista
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px', maxWidth: '480px', margin: '0 auto' }}>

        {visao === 'calendario' && (
          <>
            {/* Navegação do mês */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <button
                onClick={() => navegarMes(-1)}
                style={{ background: '#161B22', border: '1px solid #30363D', borderRadius: '6px', padding: '6px 12px', color: '#8B949E', fontSize: '12px', cursor: 'pointer' }}
              >
                ←
              </button>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '15px', fontWeight: 500, color: '#E6EDF3' }}>
                  {MESES[mesAtivo - 1]} {anoAtivo}
                </div>
                <div style={{ fontSize: '10px', color: '#3FB950', letterSpacing: '1px' }}>
                  {totalSalvos} dias salvos · energia média {mediaEnergia || '—'}/10
                </div>
              </div>
              <button
                onClick={() => navegarMes(1)}
                style={{ background: '#161B22', border: '1px solid #30363D', borderRadius: '6px', padding: '6px 12px', color: '#8B949E', fontSize: '12px', cursor: 'pointer' }}
              >
                →
              </button>
            </div>

            {/* Dias da semana */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '3px', marginBottom: '3px' }}>
              {DIAS_SEMANA.map((d, i) => (
                <div key={i} style={{ textAlign: 'center', fontSize: '10px', color: '#8B949E', padding: '2px' }}>{d}</div>
              ))}
            </div>

            {/* Grid do calendário */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '3px', marginBottom: '20px' }}>
              {celulasVazias.map((_, i) => <div key={`vazio-${i}`} />)}
              {dias.map(dia => {
                const estilo = getEstiloDia(dia)
                const entrada = getEntradaParaDia(dia)
                return (
                  <div
                    key={dia}
                    onClick={() => entrada && onEditar(entrada)}
                    style={{
                      aspectRatio: '1',
                      background: estilo.bg,
                      border: `1px ${estilo.dashed ? 'dashed' : 'solid'} ${estilo.border}`,
                      borderRadius: '3px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: estilo.fw,
                      color: estilo.text,
                      opacity: estilo.opacity || 1,
                      cursor: entrada ? 'pointer' : 'default',
                      transition: 'all 0.15s',
                    }}
                  >
                    {dia}
                  </div>
                )
              })}
            </div>

            {/* Legenda */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
              {[
                { bg: '#3FB950', border: '#3FB950', label: 'hoje' },
                { bg: '#0D2B14', border: '#3FB950', label: 'salvo' },
                { bg: '#0D2B14', border: '#1A4D24', label: 'parcial', opacity: 0.6 },
                { bg: '#161B22', border: '#30363D', label: 'não salvo' },
                { bg: '#161B22', border: '#30363D', label: 'futuro', dashed: true, opacity: 0.4 },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                  <div style={{
                    width: '10px',
                    height: '10px',
                    background: item.bg,
                    border: `1px ${item.dashed ? 'dashed' : 'solid'} ${item.border}`,
                    borderRadius: '2px',
                    opacity: item.opacity || 1,
                    flexShrink: 0,
                  }} />
                  <span style={{ fontSize: '10px', color: '#8B949E' }}>{item.label}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Visão lista */}
        {visao === 'lista' && (
          <div>
            {todasEntradas.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#8B949E', fontSize: '14px' }}>
                Nenhum dia registrado ainda.
              </div>
            )}
            {todasEntradas.map(entrada => {
              const cor = corTipoDia(entrada.tipo_dia)
              const score = corScore(entrada.score_letra)
              const confirmando = confirmandoId === entrada.id
              const removendo = removendoId === entrada.id

              return (
                <div key={entrada.id} style={{ marginBottom: '8px' }}>
                  <div style={{
                    background: '#161B22',
                    border: '1px solid #30363D',
                    borderRadius: '10px',
                    overflow: 'hidden',
                  }}>
                    <div style={{ padding: '12px 14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 500, color: '#E6EDF3', marginBottom: '4px', textTransform: 'capitalize' }}>
                            {formatarData(entrada.data)}
                          </div>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <div style={{
                              background: cor.bg,
                              border: `1px solid ${cor.border}`,
                              borderRadius: '3px',
                              padding: '1px 6px',
                              fontSize: '10px',
                              color: cor.text,
                            }}>
                              {cor.label}
                            </div>
                            <div style={{
                              background: score.bg,
                              border: `1px solid ${score.border}`,
                              borderRadius: '3px',
                              padding: '1px 6px',
                              fontSize: '10px',
                              color: score.text,
                            }}>
                              Score {entrada.score_letra}
                            </div>
                            <span style={{ fontSize: '10px', color: '#8B949E' }}>{entrada.progresso_pct}%</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            onClick={() => onEditar(entrada)}
                            style={{
                              background: '#161B22',
                              border: '1px solid #30363D',
                              borderRadius: '4px',
                              padding: '5px 10px',
                              fontSize: '11px',
                              color: '#8B949E',
                              cursor: 'pointer',
                              letterSpacing: '0.5px',
                            }}
                          >
                            editar
                          </button>
                          <button
                            onClick={() => setConfirmandoId(entrada.id)}
                            style={{
                              background: '#1A0A0A',
                              border: '1px solid #7F1D1D',
                              borderRadius: '4px',
                              padding: '5px 10px',
                              fontSize: '11px',
                              color: '#F87171',
                              cursor: 'pointer',
                              letterSpacing: '0.5px',
                            }}
                          >
                            remover
                          </button>
                        </div>
                      </div>
                      {entrada.ganho_do_dia && (
                        <div style={{ fontSize: '12px', color: '#8B949E', fontStyle: 'italic' }}>
                          "{entrada.ganho_do_dia.length > 80 ? entrada.ganho_do_dia.slice(0, 80) + '...' : entrada.ganho_do_dia}"
                        </div>
                      )}
                    </div>

                    {/* Confirmação de remoção */}
                    {confirmando && (
                      <div style={{
                        background: '#1A0A0A',
                        borderTop: '1px solid #7F1D1D',
                        padding: '12px 14px',
                      }}>
                        <div style={{ fontSize: '12px', color: '#F87171', fontWeight: 500, marginBottom: '4px' }}>
                          Remover este dia?
                        </div>
                        <div style={{ fontSize: '11px', color: '#8B949E', marginBottom: '10px' }}>
                          Esta ação não pode ser desfeita. O streak será recalculado.
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            onClick={() => handleRemover(entrada.id)}
                            disabled={removendo}
                            style={{
                              background: '#7F1D1D',
                              border: 'none',
                              borderRadius: '4px',
                              padding: '6px 16px',
                              fontSize: '11px',
                              color: '#FCA5A5',
                              cursor: 'pointer',
                              letterSpacing: '0.5px',
                            }}
                          >
                            {removendo ? 'removendo...' : 'confirmar remoção'}
                          </button>
                          <button
                            onClick={() => setConfirmandoId(null)}
                            style={{
                              background: '#161B22',
                              border: '1px solid #30363D',
                              borderRadius: '4px',
                              padding: '6px 16px',
                              fontSize: '11px',
                              color: '#8B949E',
                              cursor: 'pointer',
                            }}
                          >
                            cancelar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
