-- =============================================================
-- Kids Club — Migração do banco de dados Supabase
-- Projeto: kidsclub | ID: eqgswrhtrytcyghaaats
-- Execute no SQL Editor do painel do Supabase
-- =============================================================

-- =============================================================
-- 1. EXTENSÕES
-- =============================================================
create extension if not exists "uuid-ossp";

-- =============================================================
-- 2. TABELA: profiles
-- Criada automaticamente para cada usuário via trigger.
-- Armazena nome, role (student | teacher | admin) e avatar.
-- =============================================================
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null,
  role        text not null default 'student'
                check (role in ('student', 'teacher', 'admin')),
  avatar_url  text,
  phone       text,
  cpf         text unique,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Trigger: cria o perfil automaticamente quando um novo usuário é registrado no Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'student')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Trigger: atualiza updated_at automaticamente
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- =============================================================
-- 3. TABELA: contact_messages
-- Mensagens enviadas pelo formulário de contato.
-- =============================================================
create table if not exists public.contact_messages (
  id         uuid primary key default uuid_generate_v4(),
  name       text not null,
  email      text not null,
  phone      text,
  subject    text,
  message    text not null,
  read       boolean not null default false,
  created_at timestamptz not null default now()
);

-- =============================================================
-- 4. TABELA: leads (CRM)
-- Potenciais clientes capturados pelo site/admin.
-- =============================================================
create table if not exists public.leads (
  id           uuid primary key default uuid_generate_v4(),
  name         text not null,
  email        text not null,
  phone        text,
  child_age    int,
  interest     text,
  source       text default 'Site',
  status       text not null default 'new'
                 check (status in ('new','contacted','trial_scheduled','trial_completed','negotiation','converted','lost')),
  priority     text not null default 'medium'
                 check (priority in ('low','medium','high')),
  trial_date   date,
  notes        text,
  assigned_to  uuid references public.profiles(id),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create trigger leads_updated_at
  before update on public.leads
  for each row execute procedure public.set_updated_at();

-- =============================================================
-- 5. TABELA: plans (Planos disponíveis)
-- =============================================================
create table if not exists public.plans (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  description text,
  price       numeric(10,2) not null,
  modalities  text[] default '{}',
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

-- =============================================================
-- 6. TABELA: enrollments (Matrículas)
-- Relaciona alunos (profiles) com planos.
-- =============================================================
create table if not exists public.enrollments (
  id          uuid primary key default uuid_generate_v4(),
  student_id  uuid not null references public.profiles(id) on delete cascade,
  plan_id     uuid not null references public.plans(id),
  status      text not null default 'active'
                check (status in ('active','paused','cancelled')),
  started_at  date not null default current_date,
  ended_at    date,
  created_at  timestamptz not null default now()
);

-- =============================================================
-- 7. TABELA: classes (Aulas agendadas / ministradas)
-- =============================================================
create table if not exists public.classes (
  id           uuid primary key default uuid_generate_v4(),
  teacher_id   uuid not null references public.profiles(id),
  modality     text not null,
  scheduled_at timestamptz not null,
  duration_min int not null default 60,
  capacity     int not null default 10,
  notes        text,
  created_at   timestamptz not null default now()
);

-- =============================================================
-- 8. TABELA: class_attendances (Presença nas aulas)
-- =============================================================
create table if not exists public.class_attendances (
  id         uuid primary key default uuid_generate_v4(),
  class_id   uuid not null references public.classes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  present    boolean not null default false,
  created_at timestamptz not null default now(),
  unique (class_id, student_id)
);

-- =============================================================
-- 9. TABELA: payments (Financeiro)
-- =============================================================
create table if not exists public.payments (
  id             uuid primary key default uuid_generate_v4(),
  enrollment_id  uuid not null references public.enrollments(id),
  amount         numeric(10,2) not null,
  due_date       date not null,
  paid_at        timestamptz,
  status         text not null default 'pending'
                   check (status in ('pending','paid','overdue','cancelled')),
  method         text check (method in ('pix','credit_card','boleto','cash')),
  notes          text,
  created_at     timestamptz not null default now()
);

-- =============================================================
-- 10. TABELA: gamification_points (Gamificação dos alunos)
-- =============================================================
create table if not exists public.gamification_points (
  id          uuid primary key default uuid_generate_v4(),
  student_id  uuid not null references public.profiles(id) on delete cascade,
  points      int not null default 0,
  reason      text not null,
  awarded_by  uuid references public.profiles(id),
  created_at  timestamptz not null default now()
);

-- View auxiliar: total de pontos por aluno
create or replace view public.student_points_total as
  select student_id, sum(points) as total_points
  from public.gamification_points
  group by student_id;

-- =============================================================
-- 11. ROW LEVEL SECURITY (RLS)
-- =============================================================

-- profiles
alter table public.profiles enable row level security;

create policy "Usuário vê o próprio perfil"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Usuário edita o próprio perfil"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admin vê todos os perfis"
  on public.profiles for select
  using (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  ));

-- contact_messages: apenas admins lêem; qualquer um pode inserir
alter table public.contact_messages enable row level security;

create policy "Qualquer um pode enviar mensagem"
  on public.contact_messages for insert
  with check (true);

create policy "Admin lê mensagens de contato"
  on public.contact_messages for select
  using (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  ));

-- leads: apenas admin e teacher
alter table public.leads enable row level security;

create policy "Admin e teacher gerenciam leads"
  on public.leads for all
  using (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role in ('admin', 'teacher')
  ));

-- enrollments
alter table public.enrollments enable row level security;

create policy "Aluno vê a própria matrícula"
  on public.enrollments for select
  using (student_id = auth.uid());

create policy "Admin gerencia matrículas"
  on public.enrollments for all
  using (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  ));

-- payments
alter table public.payments enable row level security;

create policy "Aluno vê os próprios pagamentos"
  on public.payments for select
  using (exists (
    select 1 from public.enrollments e
    where e.id = enrollment_id and e.student_id = auth.uid()
  ));

create policy "Admin gerencia pagamentos"
  on public.payments for all
  using (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  ));

-- classes
alter table public.classes enable row level security;

create policy "Usuários autenticados vêem aulas"
  on public.classes for select
  using (auth.role() = 'authenticated');

create policy "Teacher e admin gerenciam aulas"
  on public.classes for all
  using (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role in ('admin', 'teacher')
  ));

-- gamification_points
alter table public.gamification_points enable row level security;

create policy "Aluno vê os próprios pontos"
  on public.gamification_points for select
  using (student_id = auth.uid());

create policy "Teacher e admin concedem pontos"
  on public.gamification_points for insert
  with check (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role in ('admin', 'teacher')
  ));

-- =============================================================
-- 12. USUÁRIOS DE DEMONSTRAÇÃO
-- Execute após criar os usuários no Supabase Auth Dashboard:
--   aluno@demo.com  / demo123  → role: student
--   professor@demo.com / demo123 → role: teacher
--   admin@demo.com  / demo123  → role: admin
--
-- Depois rode os UPDATEs abaixo trocando os UUIDs reais:
-- =============================================================

-- update public.profiles set name = 'João Silva (Demo)',   role = 'student' where id = '<UUID_ALUNO>';
-- update public.profiles set name = 'Profa. Maria Santos', role = 'teacher' where id = '<UUID_PROFESSOR>';
-- update public.profiles set name = 'Carlos Admin',        role = 'admin'   where id = '<UUID_ADMIN>';

-- =============================================================
-- 13. DADOS INICIAIS: planos de exemplo
-- =============================================================
insert into public.plans (name, description, price, modalities) values
  ('Descobridor',  'Ideal para iniciantes (até 5 anos)',  299.00, array['Natação Baby', 'Atividades Psicomotoras']),
  ('Explorador',   'Para crianças de 5 a 8 anos',         399.00, array['Natação', 'Funcional Lúdico Kids', 'Clube Recreativo']),
  ('Campeão',      'Desenvolvimento completo (8–14 anos)', 499.00, array['Natação', 'Jiu Jitsu', 'Criarte Dance', 'Funcional Lúdico Kids', 'Clube Recreativo']),
  ('Kids Training','Condicionamento avançado',             599.00, array['Natação', 'Jiu Jitsu', 'Criarte Dance', 'Funcional Lúdico Kids', 'Terapia em Grupo', 'Clube Recreativo'])
on conflict do nothing;

-- =============================================================
-- 14. CPF COMO LOGIN (alunos e professores)
-- O email de autenticação é gerado como: {cpf_sem_pontuacao}@kidsclub.local
-- A senha inicial é o próprio CPF (somente dígitos).
-- Exemplo: CPF 123.456.789-09 → email: 12345678909@kidsclub.local, senha: 12345678909
--
-- Para banco já existente (adicionar coluna cpf à tabela profiles):
-- =============================================================
alter table public.profiles add column if not exists cpf text unique;

-- Criar usuário aluno com CPF (exemplo — substitua o CPF real):
-- select supabase_admin.create_user(
--   email      := '12345678909@kidsclub.local',
--   password   := '12345678909',
--   user_metadata := '{"name": "Nome do Aluno", "role": "student"}'::jsonb
-- );

-- Após criar, vincule o CPF no perfil:
-- update public.profiles set cpf = '12345678909' where id = '<UUID_DO_USUARIO>';
