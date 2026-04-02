// ============================================
// ROTINA 10X — Tipos TypeScript
// ============================================

export type TipoDia = 'focus' | 'buffer' | 'free'

export type ScoreLetra = 'A' | 'B' | 'C' | 'D'

export interface ChecklistItem {
  id: string
  texto: string
  concluido: boolean
}

export interface Profile {
  id: string
  missao_10x: string
  prazo_missao: string | null
  por_que_10x: string
  streak_atual: number
  checklist_focus: string[]
  checklist_buffer: string[]
  checklist_free: string[]
  onboarding_concluido: boolean
  created_at: string
  updated_at: string
}

export interface DailyEntry {
  id: string
  profile_id: string
  data: string
  tipo_dia: TipoDia
  tarefa_8020: string
  tarefa_8020_concluida: boolean
  checklist_itens: ChecklistItem[]
  progresso_pct: number
  ganho_do_dia: string
  nota_energia: number
  intencao_amanha: string
  score_letra: ScoreLetra
  score_valor: number
  created_at: string
  updated_at: string
}

export interface ResultadoDia {
  score_letra: ScoreLetra
  score_valor: number
  progresso_pct: number
  tarefa_8020_concluida: boolean
  checklist_feitos: number
  checklist_total: number
  nota_energia: number
  ganho_do_dia: string
  intencao_amanha: string
  tipo_dia: TipoDia
  data: string
  streak: number
}

// Calcula o score do dia (0-100)
export function calcularScore(
  tarefa8020Concluida: boolean,
  progressoPct: number,
  notaEnergia: number
): { valor: number; letra: ScoreLetra } {
  const pontosTarefa = tarefa8020Concluida ? 40 : 0
  const pontosHabitos = Math.round(progressoPct * 0.4)
  const pontosEnergia = Math.round((notaEnergia / 10) * 20)
  const valor = pontosTarefa + pontosHabitos + pontosEnergia

  let letra: ScoreLetra
  if (valor >= 85) letra = 'A'
  else if (valor >= 65) letra = 'B'
  else if (valor >= 45) letra = 'C'
  else letra = 'D'

  return { valor, letra }
}

// Retorna cor por tipo de dia
export function corTipoDia(tipo: TipoDia) {
  const cores = {
    focus: { bg: '#0D2B14', border: '#3FB950', text: '#3FB950', label: 'Focus Day' },
    buffer: { bg: '#2D1F00', border: '#F59E0B', text: '#F59E0B', label: 'Buffer Day' },
    free: { bg: '#0D1F3D', border: '#60A5FA', text: '#60A5FA', label: 'Free Day' },
  }
  return cores[tipo]
}

// Retorna cor por score
export function corScore(letra: ScoreLetra) {
  const cores = {
    A: { bg: '#0D2B14', border: '#3FB950', text: '#3FB950' },
    B: { bg: '#1A2A0A', border: '#86EFAC', text: '#86EFAC' },
    C: { bg: '#2D1F00', border: '#F59E0B', text: '#F59E0B' },
    D: { bg: '#2D0A0A', border: '#F87171', text: '#F87171' },
  }
  return cores[letra]
}

// Formata data para exibicao em PT-BR
export function formatarData(data: string): string {
  const date = new Date(data + 'T12:00:00')
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Retorna o dia atual no formato YYYY-MM-DD
export function hoje(): string {
  return new Date().toISOString().split('T')[0]
}

// Retorna proximo dia no formato YYYY-MM-DD
export function proximoDia(data: string): string {
  const date = new Date(data + 'T12:00:00')
  date.setDate(date.getDate() + 1)
  return date.toISOString().split('T')[0]
}

// Range do calendario: 2026-01-01 ate 2029-12-31
export const CALENDARIO_INICIO = '2026-01-01'
export const CALENDARIO_FIM = '2029-12-31'

// Citacoes do livro 10x Is Easier Than 2x
export const CITACOES_10X = [
  { texto: '10x é mais simples, fácil e prático do que 2x.', autor: 'Dan Sullivan' },
  { texto: 'A única forma de melhorar seu presente é tornando seu futuro maior.', autor: 'Dan Sullivan' },
  { texto: 'Quando tornamos nossas metas impossíveis, começamos a clarificar o que realmente é necessário.', autor: 'Dan Sullivan' },
  { texto: 'O princípio 80/20 mostra que poucas atividades-chave geram resultados muito maiores.', autor: 'Dan Sullivan' },
  { texto: 'Se você quer o 10x, precisa mudar radicalmente 80% da sua vida.', autor: 'Dan Sullivan' },
  { texto: 'O seu ponto focal é a energia concentrada da sua habilidade única.', autor: 'Dan Sullivan' },
  { texto: '10x é uma forma totalmente diferente de fazer as coisas, baseada num futuro completamente diferente.', autor: 'Dan Sullivan' },
  { texto: 'Você não pode avançar e crescer até reconhecer o quanto já chegou.', autor: 'Dan Sullivan' },
  { texto: 'Estar no ganho significa medir o progresso olhando para onde você começou.', autor: 'Dan Sullivan' },
  { texto: 'Motivação por atração, não por pressão — faça o que você quer, não o que você precisa.', autor: 'Dan Sullivan' },
  { texto: 'Quanto mais você evolui sua habilidade única indo 10x repetidamente, mais poderoso você se torna.', autor: 'Dan Sullivan' },
  { texto: 'Concentre-se no 20% das atividades que produzem 80% dos resultados.', autor: 'Dan Sullivan' },
]

// Retorna citacao do dia baseada na data
export function citacaoDoDia(data?: string): typeof CITACOES_10X[0] {
  const d = data || hoje()
  const idx = d.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % CITACOES_10X.length
  return CITACOES_10X[idx]
}
