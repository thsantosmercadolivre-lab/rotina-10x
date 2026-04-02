// ============================================
// ROTINA 10X — Missão 10x
// ============================================

import { useState } from 'react'
import type { Profile } from '../../../types'

interface MissaoProps {
  profile: Profile
  onSalvar: (updates: Partial<Profile>) => Promise<void>
}

export function Missao({ profile, onSalvar }: MissaoProps) {
  const [missao, setMissao] = useState(profile.missao_10x)
  const [prazo, setPrazo] = useState(profile.prazo_missao || '')
  const [porQue, setPorQue] = useState(profile.por_que_10x || '')
  const [salvando, setSalvando] = useState(false)
  const [salvo, setSalvo] = useState(false)

  async function handleSalvar() {
    setSalvando(true)
    await onSalvar({ missao_10x: missao, prazo_missao: prazo || null, por_que_10x: porQue })
    setSalvando(false)
    setSalvo(true)
    setTimeout(() => setSalvo(false), 2000)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0D1117', paddingBottom: '80px' }}>
      <div style={{ background: '#0D1117', borderBottom: '1px solid #1C2128', padding: '16px' }}>
        <div style={{ fontSize: '9px', color: '#3FB950', letterSpacing: '3px', fontWeight: 500, marginBottom: '4px' }}>MISSÃO 10X</div>
        <div style={{ fontSize: '16px', color: '#E6EDF3', fontWeight: 500 }}>Sua grande meta</div>
      </div>

      <div style={{ padding: '16px', maxWidth: '480px', margin: '0 auto' }}>
        <div style={{
          background: '#0D2B14',
          border: '1px solid #1A4D24',
          borderLeft: '3px solid #3FB950',
          borderRadius: '0 8px 8px 0',
          padding: '12px 14px',
          marginBottom: '24px',
        }}>
          <div style={{ fontSize: '12px', color: '#3FB950', marginBottom: '4px', fontWeight: 500 }}>
            O que é uma missão 10x?
          </div>
          <div style={{ fontSize: '12px', color: '#E6EDF3', lineHeight: 1.6 }}>
            Não é dobrar o que você tem. É uma transformação radical que exige um jeito completamente diferente de pensar e agir. Se parecer assustador — está no caminho certo.
          </div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>
            MINHA MISSÃO 10X
          </label>
          <textarea
            value={missao}
            onChange={e => setMissao(e.target.value)}
            rows={4}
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
              lineHeight: 1.6,
            }}
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>
            PRAZO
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
          <label style={{ fontSize: '10px', color: '#8B949E', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>
            POR QUE ISSO É 10X E NÃO 2X?
          </label>
          <textarea
            value={porQue}
            onChange={e => setPorQue(e.target.value)}
            rows={3}
            placeholder="O que tornaria essa meta verdadeiramente transformadora?"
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
          onClick={handleSalvar}
          disabled={salvando || !missao.trim()}
          style={{
            width: '100%',
            padding: '14px',
            background: salvo ? '#0D2B14' : '#3FB950',
            border: salvo ? '1px solid #3FB950' : 'none',
            borderRadius: '8px',
            color: salvo ? '#3FB950' : '#0D1117',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            letterSpacing: '1px',
            transition: 'all 0.3s',
          }}
        >
          {salvando ? 'SALVANDO...' : salvo ? 'MISSÃO SALVA!' : 'SALVAR MISSÃO'}
        </button>
      </div>
    </div>
  )
}

// ============================================
// ROTINA 10X — Configurações
// ============================================

interface ConfigProps {
  profile: Profile
  onSalvar: (updates: Partial<Profile>) => Promise<void>
}

export function Config({ profile, onSalvar }: ConfigProps) {
  const [focusItems, setFocusItems] = useState<string[]>(profile.checklist_focus)
  const [bufferItems, setBufferItems] = useState<string[]>(profile.checklist_buffer)
  const [freeItems, setFreeItems] = useState<string[]>(profile.checklist_free)
  const [abaAtiva, setAbaAtiva] = useState<'focus' | 'buffer' | 'free'>('focus')
  const [salvando, setSalvando] = useState(false)
  const [salvo, setSalvo] = useState(false)

  const mapaItens = { focus: focusItems, buffer: bufferItems, free: freeItems }
  const mapaSet = { focus: setFocusItems, buffer: setBufferItems, free: setFreeItems }

  function adicionarItem() {
    mapaSet[abaAtiva](prev => [...prev, ''])
  }

  function editarItem(index: number, valor: string) {
    mapaSet[abaAtiva](prev => prev.map((item, i) => i === index ? valor : item))
  }

  function removerItem(index: number) {
    mapaSet[abaAtiva](prev => prev.filter((_, i) => i !== index))
  }

  async function handleSalvar() {
    setSalvando(true)
    await onSalvar({
      checklist_focus: focusItems.filter(i => i.trim()),
      checklist_buffer: bufferItems.filter(i => i.trim()),
      checklist_free: freeItems.filter(i => i.trim()),
    })
    setSalvando(false)
    setSalvo(true)
    setTimeout(() => setSalvo(false), 2000)
  }

  const ABAS = [
    { key: 'focus' as const, label: 'Focus', cor: '#3FB950' },
    { key: 'buffer' as const, label: 'Buffer', cor: '#F59E0B' },
    { key: 'free' as const, label: 'Free', cor: '#60A5FA' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#0D1117', paddingBottom: '80px' }}>
      <div style={{ background: '#0D1117', borderBottom: '1px solid #1C2128', padding: '16px' }}>
        <div style={{ fontSize: '9px', color: '#3FB950', letterSpacing: '3px', fontWeight: 500, marginBottom: '4px' }}>CONFIGURAÇÕES</div>
        <div style={{ fontSize: '16px', color: '#E6EDF3', fontWeight: 500 }}>Personalizar checklist</div>
      </div>

      <div style={{ padding: '16px', maxWidth: '480px', margin: '0 auto' }}>
        <div style={{ fontSize: '12px', color: '#8B949E', lineHeight: 1.6, marginBottom: '20px' }}>
          Personalize os hábitos de cada tipo de dia. Eles aparecem no checklist de acordo com o tipo que você escolher.
        </div>

        {/* Abas */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', marginBottom: '16px' }}>
          {ABAS.map(aba => (
            <button
              key={aba.key}
              onClick={() => setAbaAtiva(aba.key)}
              style={{
                padding: '8px',
                background: abaAtiva === aba.key ? '#0D2B14' : '#161B22',
                border: `1px solid ${abaAtiva === aba.key ? aba.cor : '#30363D'}`,
                borderRadius: '6px',
                color: abaAtiva === aba.key ? aba.cor : '#8B949E',
                fontSize: '12px',
                fontWeight: 500,
                cursor: 'pointer',
                letterSpacing: '1px',
              }}
            >
              {aba.label} Day
            </button>
          ))}
        </div>

        {/* Lista de itens */}
        <div style={{ marginBottom: '12px' }}>
          {mapaItens[abaAtiva].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
              <input
                type="text"
                value={item}
                onChange={e => editarItem(i, e.target.value)}
                style={{
                  flex: 1,
                  background: '#161B22',
                  border: '1px solid #30363D',
                  borderRadius: '6px',
                  padding: '10px 12px',
                  color: '#E6EDF3',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
              <button
                onClick={() => removerItem(i)}
                style={{
                  background: '#1A0A0A',
                  border: '1px solid #7F1D1D',
                  borderRadius: '6px',
                  padding: '8px 10px',
                  color: '#F87171',
                  fontSize: '12px',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={adicionarItem}
          style={{
            width: '100%',
            padding: '10px',
            background: 'none',
            border: '1px dashed #30363D',
            borderRadius: '6px',
            color: '#8B949E',
            fontSize: '13px',
            cursor: 'pointer',
            marginBottom: '24px',
          }}
        >
          + adicionar hábito
        </button>

        <button
          onClick={handleSalvar}
          disabled={salvando}
          style={{
            width: '100%',
            padding: '14px',
            background: salvo ? '#0D2B14' : '#3FB950',
            border: salvo ? '1px solid #3FB950' : 'none',
            borderRadius: '8px',
            color: salvo ? '#3FB950' : '#0D1117',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            letterSpacing: '1px',
            transition: 'all 0.3s',
          }}
        >
          {salvando ? 'SALVANDO...' : salvo ? 'CONFIGURAÇÕES SALVAS!' : 'SALVAR CONFIGURAÇÕES'}
        </button>
      </div>
    </div>
  )
}
