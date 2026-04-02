-- ============================================
-- ROTINA 10X — Schema Supabase
-- Execute no SQL Editor do seu projeto Supabase
-- ============================================

-- Tabela de perfis do usuario
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  missao_10x text not null default '',
  prazo_missao date,
  por_que_10x text default '',
  streak_atual integer default 0,
  checklist_focus text[] default array[
    'Completei minha tarefa 80/20',
    'Protegi meu tempo de foco',
    'Deleguei o que nao e meu',
    'Avancei na minha missao 10x',
    'Aprendi algo relevante hoje'
  ],
  checklist_buffer text[] default array[
    'Respondi emails e mensagens pendentes',
    'Organizei minha agenda da semana',
    'Deleguei tarefas para o time',
    'Resolvi pendencias operacionais',
    'Planejei os proximos Focus Days'
  ],
  checklist_free text[] default array[
    'Descansei sem pensar no trabalho',
    'Fiz algo que me da prazer',
    'Passei tempo de qualidade com quem amo',
    'Cuidei do meu corpo e mente'
  ],
  onboarding_concluido boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Tabela de entradas diarias
create table if not exists daily_entries (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  data date not null,
  tipo_dia text check (tipo_dia in ('focus', 'buffer', 'free')) not null,
  tarefa_8020 text default '',
  tarefa_8020_concluida boolean default false,
  checklist_itens jsonb default '[]',
  progresso_pct integer default 0,
  ganho_do_dia text default '',
  nota_energia integer check (nota_energia between 1 and 10),
  intencao_amanha text default '',
  score_letra text check (score_letra in ('A', 'B', 'C', 'D')),
  score_valor integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(profile_id, data)
);

-- Index para buscas por data
create index if not exists idx_daily_entries_data on daily_entries(profile_id, data desc);

-- Funcao para recalcular streak
create or replace function calcular_streak(p_profile_id uuid)
returns integer as $$
declare
  v_streak integer := 0;
  v_data date := current_date;
  v_existe boolean;
begin
  loop
    select exists(
      select 1 from daily_entries
      where profile_id = p_profile_id
      and data = v_data
      and ganho_do_dia != ''
    ) into v_existe;

    if not v_existe then
      exit;
    end if;

    v_streak := v_streak + 1;
    v_data := v_data - 1;
  end loop;

  return v_streak;
end;
$$ language plpgsql;

-- Funcao para atualizar updated_at automaticamente
create or replace function handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on profiles
  for each row execute function handle_updated_at();

create trigger daily_entries_updated_at
  before update on daily_entries
  for each row execute function handle_updated_at();
