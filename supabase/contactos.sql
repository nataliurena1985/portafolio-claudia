-- Tabla de contactos para el portfolio
-- Ejecutar en Supabase: SQL Editor > New query > Run

create table if not exists public.contactos (
  id bigint generated always as identity primary key,
  nombre text not null,
  email text not null,
  empresa text,
  tipo text not null check (tipo in ('Oferta laboral', 'Freelance', 'Consultoría', 'Charla', 'Otra')),
  stack text,
  disponibilidad text,
  presupuesto text,
  mensaje text not null check (char_length(mensaje) <= 500),
  origen text not null default 'portfolio',
  leido boolean not null default false,
  created_at timestamptz not null default now()
);

-- Índices útiles para gestión
create index if not exists contactos_created_at_idx on public.contactos (created_at desc);
create index if not exists contactos_leido_idx on public.contactos (leido);

-- Habilitar RLS (la service_role key la ignora; no se crean políticas públicas)
alter table public.contactos enable row level security;

-- (Opcional) Si quisieras leer desde el frontend con anon key, crearías una policy de SELECT.
-- Para este caso NO es necesario: las inserciones se hacen desde la API server-side con service_role.
