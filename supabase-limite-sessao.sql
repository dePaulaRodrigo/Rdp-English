-- Four Words — limite de tamanho de cada sessão (16/12/2026)
-- Rodar uma vez no SQL Editor do Supabase. Pode ser rodado de novo sem problema.
-- NÃO depende de rodar de novo supabase-protecao.sql (e não o substitui).
--
-- Por quê: a função save_session recusava sessões com mais de 100 KB, medidos SEM compressão.
-- Cada exercício concluído ocupa cerca de 200 a 400 bytes nos dados do código. Com 521 lições,
-- um aluno que fizesse todo o site chegaria a cerca de 570 KB, e só a Gramática inteira passaria de 130 KB.
-- Acima do limite, o progresso deixava de ser enviado ao servidor (ficava só no aparelho).
-- Hoje (16/12/2026) a maior sessão tem cerca de 12 KB; ninguém foi afetado ainda.
--
-- O que muda: o limite de envio passa a 800 KB (sem compressão). O banco guarda os dados comprimidos
-- (cerca de 2 a 3 vezes menores), por isso a regra da tabela passa a 400 KB já comprimidos.
-- O teto geral de 300 MB das tabelas (função _limit) continua valendo.

alter table public.sessions drop constraint if exists sessions_data_size;
alter table public.sessions add constraint sessions_data_size check (pg_column_size(data) < 400000);

create or replace function public.save_session(p_hash text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if pg_column_size(p_data) >= 800000 then
    raise exception 'limite: tamanho';
  end if;
  update sessions set data = p_data, updated_at = now() where code_hash = p_hash;
  return found;
end $$;

revoke all on function public.save_session(text, jsonb)    from public;
grant execute on function public.save_session(text, jsonb) to anon, authenticated;
