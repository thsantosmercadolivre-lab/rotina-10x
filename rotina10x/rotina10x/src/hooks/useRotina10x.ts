// ============================================
// ROTINA 10X — Hook principal de estado global
// ============================================

import { useState, useEffect, useCallback } from 'react'
import type { Profile, DailyEntry, TipoDia, ChecklistItem } from '../types'
import { hoje, proximoDia, calcularScore } from '../types'
import {
  inicializarApp,
  atualizarProfile,
  getEntradaDeHoje,
  getEntradaPorData,
  salvarEntradaDia,
  editarEntrada,
  removerEntrada,
  getTodasEntradas,
} from '../lib/supabase'

export type Tela = 'onboarding' | 'home' | 'reflexao' | 'historico' | 'missao' | 'config' | 'resultado' | 'meditacao'

export interface EstadoDia {
  data: string
  tipo_dia: TipoDia
  tarefa_8020: string
  tarefa_8020_concluida: boolean
  checklist_itens: ChecklistItem[]
  progresso_pct: number
}

export interface EstadoReflexao {
  ganho_do_dia: string
  nota_energia: number
  intencao_amanha: string
}

export function useRotina10x() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [entradaHoje, setEntradaHoje] = useState<DailyEntry | null>(null)
  const [todasEntradas, setTodasEntradas] = useState<DailyEntry[]>([])
  const [telaAtual, setTelaAtual] = useState<Tela>('home')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)
  const [dataAtiva, setDataAtiva] = useState<string>(hoje())
  const [ultimoResultado, setUltimoResultado] = useState<DailyEntry | null>(null)

  // Estado local do dia (antes de salvar)
  const [estadoDia, setEstadoDia] = useState<EstadoDia>({
    data: hoje(),
    tipo_dia: 'focus',
    tarefa_8020: '',
    tarefa_8020_concluida: false,
    checklist_itens: [],
    progresso_pct: 0,
  })

  const [estadoReflexao, setEstadoReflexao] = useState<EstadoReflexao>({
    ganho_do_dia: '',
    nota_energia: 7,
    intencao_amanha: '',
  })

  // Inicializa o app
  useEffect(() => {
    async function init() {
      setCarregando(true)
      try {
        const p = await inicializarApp()
        if (!p) {
          setErro('Erro ao conectar com o banco de dados.')
          return
        }
        setProfile(p)

        if (!p.onboarding_concluido) {
          setTelaAtual('onboarding')
        } else {
          await carregarDadosDia(p, hoje())
        }
      } catch {
        setErro('Erro inesperado ao iniciar o app.')
      } finally {
        setCarregando(false)
      }
    }
    init()
  }, [])

  const carregarDadosDia = useCallback(async (p: Profile, data: string) => {
    const entrada = await getEntradaDeHoje(p.id)
    setEntradaHoje(entrada)
    setDataAtiva(data)

    if (entrada) {
      setEstadoDia({
        data: entrada.data,
        tipo_dia: entrada.tipo_dia,
        tarefa_8020: entrada.tarefa_8020,
        tarefa_8020_concluida: entrada.tarefa_8020_concluida,
        checklist_itens: entrada.checklist_itens,
        progresso_pct: entrada.progresso_pct,
      })
      setEstadoReflexao({
        ganho_do_dia: entrada.ganho_do_dia,
        nota_energia: entrada.nota_energia || 7,
        intencao_amanha: entrada.intencao_amanha,
      })
    } else {
      // Novo dia — inicializa checklist pelo tipo de dia
      const checklist = montarChecklist(p, 'focus')
      setEstadoDia({
        data,
        tipo_dia: 'focus',
        tarefa_8020: '',
        tarefa_8020_concluida: false,
        checklist_itens: checklist,
        progresso_pct: 0,
      })
      setEstadoReflexao({ ganho_do_dia: '', nota_energia: 7, intencao_amanha: '' })
    }
  }, [])

  function montarChecklist(p: Profile, tipo: TipoDia): ChecklistItem[] {
    const textos =
      tipo === 'focus'
        ? p.checklist_focus
        : tipo === 'buffer'
        ? p.checklist_buffer
        : p.checklist_free

    return textos.map((texto, i) => ({
      id: `${tipo}-${i}`,
      texto,
      concluido: false,
    }))
  }

  // Atualiza tipo do dia e reinicia checklist
  function atualizarTipoDia(tipo: TipoDia) {
    if (!profile) return
    const checklist = montarChecklist(profile, tipo)
    setEstadoDia(prev => ({
      ...prev,
      tipo_dia: tipo,
      checklist_itens: checklist,
      progresso_pct: 0,
    }))
  }

  // Marca/desmarca item do checklist
  function toggleChecklist(id: string) {
    setEstadoDia(prev => {
      const novos = prev.checklist_itens.map(item =>
        item.id === id ? { ...item, concluido: !item.concluido } : item
      )
      const feitos = novos.filter(i => i.concluido).length
      const pct = novos.length > 0 ? Math.round((feitos / novos.length) * 100) : 0
      return { ...prev, checklist_itens: novos, progresso_pct: pct }
    })
  }

  // Salva o dia completo
  async function salvarDia(): Promise<DailyEntry | null> {
    if (!profile) return null

    const entrada = await salvarEntradaDia(profile.id, {
      data: estadoDia.data,
      tipo_dia: estadoDia.tipo_dia,
      tarefa_8020: estadoDia.tarefa_8020,
      tarefa_8020_concluida: estadoDia.tarefa_8020_concluida,
      checklist_itens: estadoDia.checklist_itens,
      progresso_pct: estadoDia.progresso_pct,
      ganho_do_dia: estadoReflexao.ganho_do_dia,
      nota_energia: estadoReflexao.nota_energia,
      intencao_amanha: estadoReflexao.intencao_amanha,
    })

    if (entrada) {
      setUltimoResultado(entrada)
      setEntradaHoje(entrada)

      // Atualiza streak no profile
      const profileAtualizado = await atualizarProfile(profile.id, {})
      if (profileAtualizado) setProfile(profileAtualizado)

      // Recarrega todas entradas
      const todas = await getTodasEntradas(profile.id)
      setTodasEntradas(todas)

      setTelaAtual('resultado')
    }

    return entrada
  }

  // Avanca para o proximo dia apos ver resultado
  async function avancarParaProximoDia() {
    if (!profile) return
    const proximo = proximoDia(estadoDia.data)
    await carregarDadosDia(profile, proximo)
    setTelaAtual('home')
  }

  // Edita entrada existente no historico
  async function editarEntradaHistorico(
    id: string,
    updates: Partial<DailyEntry>
  ): Promise<boolean> {
    if (!profile) return false
    const resultado = await editarEntrada(id, profile.id, updates)
    if (resultado) {
      const todas = await getTodasEntradas(profile.id)
      setTodasEntradas(todas)
      const profileAtualizado = await atualizarProfile(profile.id, {})
      if (profileAtualizado) setProfile(profileAtualizado)
      return true
    }
    return false
  }

  // Remove entrada do historico
  async function removerEntradaHistorico(id: string): Promise<boolean> {
    if (!profile) return false
    const ok = await removerEntrada(id, profile.id)
    if (ok) {
      const todas = await getTodasEntradas(profile.id)
      setTodasEntradas(todas)
      const profileAtualizado = await atualizarProfile(profile.id, {})
      if (profileAtualizado) setProfile(profileAtualizado)
    }
    return ok
  }

  // Carrega todas as entradas (para historico)
  async function carregarHistorico() {
    if (!profile) return
    const todas = await getTodasEntradas(profile.id)
    setTodasEntradas(todas)
  }

  // Completa onboarding
  async function concluirOnboarding(dados: {
    missao_10x: string
    prazo_missao: string
    por_que_10x: string
  }) {
    if (!profile) return
    const atualizado = await atualizarProfile(profile.id, {
      ...dados,
      onboarding_concluido: true,
    })
    if (atualizado) {
      setProfile(atualizado)
      await carregarDadosDia(atualizado, hoje())
      setTelaAtual('home')
    }
  }

  // Salva configuracoes
  async function salvarConfig(updates: Partial<Profile>) {
    if (!profile) return
    const atualizado = await atualizarProfile(profile.id, updates)
    if (atualizado) setProfile(atualizado)
  }

  return {
    // Estado
    profile,
    entradaHoje,
    todasEntradas,
    telaAtual,
    carregando,
    erro,
    dataAtiva,
    estadoDia,
    estadoReflexao,
    ultimoResultado,

    // Acoes de navegacao
    setTelaAtual,

    // Acoes do dia
    setEstadoDia,
    setEstadoReflexao,
    atualizarTipoDia,
    toggleChecklist,
    salvarDia,
    avancarParaProximoDia,

    // Acoes do historico
    carregarHistorico,
    editarEntradaHistorico,
    removerEntradaHistorico,

    // Acoes de perfil
    concluirOnboarding,
    salvarConfig,
    setProfile,
  }
}
