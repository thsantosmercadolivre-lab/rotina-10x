# Rotina 10x

App de desafio diário baseado no livro **10x Is Easier Than 2x** de Dan Sullivan.

---

## Stack

- React 18 + TypeScript + Vite
- Supabase (banco de dados)
- Lovable (deploy)

---

## Como fazer o deploy no Lovable

### Passo 1 — Supabase

1. Acesse [app.supabase.com](https://app.supabase.com)
2. Crie um novo projeto ou use um existente
3. Vá em **SQL Editor** e cole o conteúdo de `supabase-schema.sql`
4. Execute o SQL — isso cria as tabelas `profiles` e `daily_entries`
5. Vá em **Settings → API** e copie:
   - `Project URL`
   - `anon public` key

### Passo 2 — GitHub

1. Crie um repositório no GitHub
2. Faça upload de todos os arquivos desta pasta
3. **NUNCA** suba o arquivo `.env` — apenas o `.env.example`

### Passo 3 — Lovable

1. Acesse [lovable.dev](https://lovable.dev)
2. Clique em **Import from GitHub**
3. Selecione o repositório
4. Vá em **Settings → Environment Variables** e adicione:
   ```
   VITE_SUPABASE_URL = https://seu-projeto.supabase.co
   VITE_SUPABASE_ANON_KEY = sua_anon_key
   ```
5. Salve e aguarde o deploy

---

## Estrutura do projeto

```
src/
  App.tsx                          ← componente raiz
  main.tsx                         ← entrada da aplicação
  index.css                        ← estilos globais
  types/
    index.ts                       ← tipos + funções utilitárias
  lib/
    supabase.ts                    ← cliente + todas as funções de dados
  hooks/
    useRotina10x.ts                ← hook de estado global
  components/
    layout/
      Navbar.tsx                   ← navegação inferior
    features/
      onboarding/Onboarding.tsx    ← tela de boas-vindas
      home/Home.tsx                ← dashboard do dia
      reflexao/Reflexao.tsx        ← reflexão + timer
      resultado/Resultado.tsx      ← card de resultado (Score A/B/C)
      historico/Historico.tsx      ← calendário 2026-2029 + lista
      config/MissaoConfig.tsx      ← missão 10x + configurações
```

---

## Funcionalidades

### Fase 1 (entregue)
- Onboarding com missão 10x e explicação dos 3 tipos de dia
- Home: tipo do dia, campo 80/20, checklist adaptado, streak, citação
- Reflexão: ganho do dia, nota de energia, intenção para amanhã, timer pomodoro
- Card de resultado com Score A/B/C calculado automaticamente
- Avanço automático para o próximo dia após salvar
- Histórico com calendário completo 2026 → 2029
- Editar e remover qualquer dia salvo
- Configurações: personalizar checklist de cada tipo de dia
- Missão 10x editável a qualquer momento

### Fase 2 (futura — após 1 semana de uso)
- Gráfico de energia ao longo do tempo
- Relatório semanal automático
- Comparar períodos

### Fase 3 (futura — após 7 dias de dados)
- IA coach 10x: feedback semanal baseado nos seus registros

---

## Cálculo do Score

| Fator | Peso |
|-------|------|
| Tarefa 80/20 concluída | 40 pontos |
| % do checklist completo | até 40 pontos |
| Nota de energia (÷10 × 20) | até 20 pontos |

| Score | Pontuação |
|-------|-----------|
| A | 85 — 100 |
| B | 65 — 84 |
| C | 45 — 64 |
| D | 0 — 44 |

---

## Calendário

- Range: **01/01/2026** até **31/12/2029**
- Total: **1.461 dias** (4 anos completos)
- Verde sólido = dia completo (≥80% do checklist + ganho registrado)
- Verde fraco = dia parcial
- Cinza = dia sem registro
- Tracejado = dia futuro

---

*Baseado no livro 10x Is Easier Than 2x — Dan Sullivan com Dr. Benjamin Hardy*
