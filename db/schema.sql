-- SQL para criar as tabelas no Supabase
create extension if not exists "uuid-ossp";

create table if not exists authors (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  bio text,
  birth_date date,
  created_at timestamptz default now()
);

create table if not exists books (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  isbn text,
  year int,
  price numeric,
  description text,
  author_id uuid references authors(id) on delete set null,
  created_at timestamptz default now()
);

create table if not exists dvds (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  director text,
  year int,
  price numeric,
  description text,
  author_id uuid references authors(id) on delete set null,
  created_at timestamptz default now()
);

create table if not exists cds (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  artist text,
  year int,
  price numeric,
  description text,
  author_id uuid references authors(id) on delete set null,
  created_at timestamptz default now()
);
