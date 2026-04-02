// ============================================
// ROTINA 10X — Cliente Supabase + Funções
// ============================================

import { createClient } from '@supabase/supabase-js'
import type { Profile, DailyEntry, ChecklistItem, TipoDia, ScoreLetra } from '../types'
import { calcularScore, hoje } from '../types'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ── PROFILE ──────────────────────────────────

export async function getProfile(id: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single()
  if (error) return null
  return data
}

export async function criarProfile(): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .insert({})
    .select()
    .single()
  if (error) return null
  return data
}

export async function atualizarProfile(
  id: string,
  updates: Partial<Profile>
): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) return null
  return data
}

// ── DAILY ENTRIES ─────────────────────────────

export async function getEntradaDeHoje(profileId: string): Promise<DailyEntry | null> {
  const { data, error } = await supabase
    .from('daily_entries')
    .select('*')
    .eq('profile_id', profileId)
    .eq('data', hoje())
    .single()
  if (error) return null
  return data
}

export async function getEntradaPorData(
  profileId: string,
  data: string
): Promise<DailyEntry | null> {
  const { data: entry, error } = await supabase
    .from('daily_entries')
    .select('*')
    .eq('profile_id', profileId)
    .eq('data', data)
    .single()
  if (error) return null
  return entry
}

export async function getTodasEntradas(profileId: string): Promise<DailyEntry[]> {
  const { data, error } = await supabase
    .from('daily_entries')
    .select('*')
    .eq('profile_id', profileId)
    .order('data', { ascending: false })
  if (error) return []
  return data || []
}

export async function salvarEntradaDia(
  profileId: string,
  dados: {
    data: string
    tipo_dia: TipoDia
    tarefa_8020: string
    tarefa_8020_concluida: boolean
    checklist_itens: ChecklistItem[]
    progresso_pct: number
    ganho_do_dia: string
    nota_energia: number
    intencao_amanha: string
  }
): Promise<DailyEntry | null> {
  const { valor, letra } = calcularScore(
    dados.tarefa_8020_concluida,
    dados.progresso_pct,
    dados.nota_energia
  )

  const payload = {
    profile_id: profileId,
    ...dados,
    score_valor: valor,
    score_letra: letra as ScoreLetra,
  }

  // Upsert — cria ou atualiza se ja existe para esta data
  const { data, error } = await supabase
    .from('daily_entries')
    .upsert(payload, { onConflict: 'profile_id,data' })
    .select()
    .single()

  if (error) return null

  // Recalcula streak
  await recalcularStreak(profileId)

  return data
}

export async function editarEntrada(
  id: string,
  profileId: string,
  updates: Partial<DailyEntry>
): Promise<DailyEntry | null> {
  // Recalcula score se campos relevantes foram alterados
  if (
    updates.tarefa_8020_concluida !== undefined ||
    updates.progresso_pct !== undefined ||
    updates.nota_energia !== undefined
  ) {
    const entrada = await getEntradaPorData(profileId, updates.data || hoje())
    if (entrada) {
      const { valor, letra } = calcularScore(
        updates.tarefa_8020_concluida ?? entrada.tarefa_8020_concluida,
        updates.progresso_pct ?? entrada.progresso_pct,
        updates.nota_energia ?? entrada.nota_energia
      )
      updates.score_valor = valor
      updates.score_letra = letra as ScoreLetra
    }
  }

  const { data, error } = await supabase
    .from('daily_entries')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) return null

  await recalcularStreak(profileId)
  return data
}

export async function removerEntrada(
  id: string,
  profileId: string
): Promise<boolean> {
  const { error } = await supabase
    .from('daily_entries')
    .delete()
    .eq('id', id)

  if (error) return false

  await recalcularStreak(profileId)
  return true
}

// ── STREAK ────────────────────────────────────

export async function recalcularStreak(profileId: string): Promise<number> {
  const { data } = await supabase
    .from('daily_entries')
    .select('data, ganho_do_dia')
    .eq('profile_id', profileId)
    .order('data', { ascending: false })

  if (!data || data.length === 0) {
    await atualizarProfile(profileId, { streak_atual: 0 })
    return 0
  }

  let streak = 0
  let dataAtual = new Date()
  dataAtual.setHours(12, 0, 0, 0)

  for (const entry of data) {
    const dataEntry = new Date(entry.data + 'T12:00:00')
    const diffDias = Math.round(
      (dataAtual.getTime() - dataEntry.getTime()) / (1000 * 60 * 60 * 24)
    )

    if (diffDias === streak && entry.ganho_do_dia && entry.ganho_do_dia.trim() !== '') {
      streak++
    } else if (diffDias > streak) {
      break
    }
  }

  await atualizarProfile(profileId, { streak_atual: streak })
  return streak
}

// ── CALENDARIO ────────────────────────────────

export async function getEntradasDoMes(
  profileId: string,
  ano: number,
  mes: number
): Promise<DailyEntry[]> {
  const inicio = `${ano}-${String(mes).padStart(2, '0')}-01`
  const fim = new Date(ano, mes, 0).toISOString().split('T')[0]

  const { data, error } = await supabase
    .from('daily_entries')
    .select('*')
    .eq('profile_id', profileId)
    .gte('data', inicio)
    .lte('data', fim)

  if (error) return []
  return data || []
}

// ── STORAGE LOCAL DO PROFILE ID ────────────────

const PROFILE_KEY = 'rotina10x_profile_id'

export function getProfileIdLocal(): string | null {
  return localStorage.getItem(PROFILE_KEY)
}

export function salvarProfileIdLocal(id: string): void {
  localStorage.setItem(PROFILE_KEY, id)
}

export async function inicializarApp(): Promise<Profile | null> {
  let profileId = getProfileIdLocal()

  if (!profileId) {
    const profile = await criarProfile()
    if (!profile) return null
    salvarProfileIdLocal(profile.id)
    return profile
  }

  const profile = await getProfile(profileId)
  if (!profile) {
    const novoProfile = await criarProfile()
    if (!novoProfile) return null
    salvarProfileIdLocal(novoProfile.id)
    return novoProfile
  }

  return profile
}
