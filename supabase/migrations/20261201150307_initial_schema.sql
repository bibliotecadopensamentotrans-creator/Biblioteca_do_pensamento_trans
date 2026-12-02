-- Tipos
create type public.work_format as enum ('text', 'music', 'web', 'image');
create type public.contact_kind as enum ('suggestion', 'participate', 'request_work');

-- Mantém a coluna updated_at atualizada
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Autorias
create table public.authors (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  mini_bio text,
  origin text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger authors_set_updated_at
  before update on public.authors
  for each row execute function public.set_updated_at();

create table public.author_links (
  id bigint generated always as identity primary key,
  author_id bigint not null references public.authors (id) on delete cascade,
  label text not null,
  url text not null,
  position int not null default 1
);

create index author_links_author_id_idx on public.author_links (author_id);

-- Dados de identidade: só aparecem publicamente se is_public for verdadeiro
create table public.author_identity (
  author_id bigint primary key references public.authors (id) on delete cascade,
  gender_identity text,
  pronouns text,
  ethnic_racial_profile text,
  is_public boolean not null default false
);

-- Dados internos: sem acesso público
create table public.author_private (
  author_id bigint primary key references public.authors (id) on delete cascade,
  gender_identity_original text,
  internal_notes text
);

-- Obras
create table public.works (
  id bigint generated always as identity primary key,
  catalog_number text not null unique,
  title text not null,
  format public.work_format not null default 'text',
  doc_type text,
  publication_year int check (publication_year between 1500 and 2100),
  pages int check (pages > 0),
  venue text,
  institution text,
  publication_state text check (publication_state ~ '^[A-Z]{2}$'),
  knowledge_area text,
  subareas text[] not null default '{}',
  abstract text,
  keywords text[] not null default '{}',
  file_path text,
  original_file_path text,
  external_url text,
  is_downloadable boolean not null default true,
  source_url text,
  accessed_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger works_set_updated_at
  before update on public.works
  for each row execute function public.set_updated_at();

create index works_format_idx on public.works (format);

-- Ligação entre obras e autorias (position 1 = principal)
create table public.work_authors (
  work_id bigint not null references public.works (id) on delete cascade,
  author_id bigint not null references public.authors (id) on delete cascade,
  position int not null default 1,
  primary key (work_id, author_id)
);

create index work_authors_author_id_idx on public.work_authors (author_id);

-- Galeria de imagens das obras visuais
create table public.work_images (
  id bigint generated always as identity primary key,
  work_id bigint not null references public.works (id) on delete cascade,
  file_path text not null,
  alt_text text not null,
  position int not null default 1
);

create index work_images_work_id_idx on public.work_images (work_id);

-- Mensagens do formulário de contato (gravadas só pelo servidor)
create table public.contact_messages (
  id bigint generated always as identity primary key,
  kind public.contact_kind not null,
  body text not null check (char_length(body) between 1 and 5000),
  reply_email text,
  created_at timestamptz not null default now()
);

-- Segurança: ligar RLS em todas as tabelas
alter table public.authors enable row level security;
alter table public.author_links enable row level security;
alter table public.author_identity enable row level security;
alter table public.author_private enable row level security;
alter table public.works enable row level security;
alter table public.work_authors enable row level security;
alter table public.work_images enable row level security;
alter table public.contact_messages enable row level security;

-- Leitura pública apenas do que é público
create policy "leitura publica" on public.authors
  for select to anon, authenticated using (true);
create policy "leitura publica" on public.author_links
  for select to anon, authenticated using (true);
create policy "leitura publica" on public.works
  for select to anon, authenticated using (true);
create policy "leitura publica" on public.work_authors
  for select to anon, authenticated using (true);
create policy "leitura publica" on public.work_images
  for select to anon, authenticated using (true);
create policy "identidade somente se autorizada" on public.author_identity
  for select to anon, authenticated using (is_public);

-- Permissões explícitas
grant select on
  public.authors,
  public.author_links,
  public.author_identity,
  public.works,
  public.work_authors,
  public.work_images
  to anon, authenticated;

revoke all on public.author_private, public.contact_messages from anon, authenticated;