-- E-mail com o código e lista de novidades (26/12/2026). Seguro para rodar de novo.
-- 1) Limites novos. PARA MUDAR UM LIMITE: altere o número abaixo e rode só este bloco (até o segundo $f$;).
create or replace function public._limit(p_name text)
returns integer language sql immutable set search_path to 'public' as $f$
  select case p_name
    when 'create_per_ip_hour'  then 30    -- códigos novos por endereço, por hora (uma turma ou rede de celular divide o endereço)
    when 'create_global_hour'  then 500   -- códigos novos no total, por hora
    when 'create_per_day'      then 2000  -- códigos novos no total, por dia
    when 'miss_per_ip_hour'    then 30    -- códigos errados por endereço, por hora
    when 'miss_global_hour'    then 2000  -- códigos errados no total, por hora
    when 'table_max_mb'        then 300   -- tamanho máximo das tabelas (sessões + registro de uso)
    when 'mail_per_ip_hour'    then 10    -- pedidos de e-mail por endereço de internet, por hora
    when 'mail_per_ip_day'     then 20    -- pedidos de e-mail por endereço de internet, por dia (28/12/2026)
    when 'mail_per_code_day'   then 3     -- pedidos de e-mail por código, por dia
    when 'mail_per_dest_day'   then 3     -- pedidos para o mesmo destinatário, por dia
    when 'mail_global_day'     then 250   -- mensagens no total, por dia (o plano gratuito do Brevo envia 300)
  end
$f$;

create or replace function public.create_session(p_hash text)
returns boolean language plpgsql security definer set search_path to 'public' as $f$
declare v_ip text := _client_ip();
begin
  perform _housekeeping();
  if _storage_bytes() > _limit('table_max_mb')::bigint * 1024 * 1024 then
    raise exception 'limite: armazenamento';
  end if;
  if _count('create', v_ip, interval '1 hour') >= _limit('create_per_ip_hour')
     or _count('create', null, interval '1 hour') >= _limit('create_global_hour')
     or _count('create', null, interval '1 day') >= _limit('create_per_day') then
    raise exception 'limite: criacao';
  end if;
  insert into rate_events(ip, kind) values (v_ip, 'create');
  insert into sessions(code_hash) values (p_hash);
  return true;
exception when unique_violation then
  return false;
end $f$;

-- 2) Porteiro do e-mail: só a função "email" (com a chave secreta) pode chamar.
--    Guarda por até um dia impressões com o segredo do dia, nunca o e-mail nem o endereço de internet.
create or replace function public.mail_gate(p_hash text, p_ip text, p_email text, p_n integer)
returns text language plpgsql security definer set search_path to 'public' as $f$
declare s text; v_ip text; v_to text; v_code text; n int := least(greatest(coalesce(p_n, 1), 1), 2);
begin
  perform pg_advisory_xact_lock(hashtext('mail_gate'));   -- um pedido por vez: o limite não é furado por envios simultâneos
  if not exists (select 1 from sessions where code_hash = p_hash) then return 'codigo'; end if;
  perform _client_ip();                                    -- garante o segredo do dia
  select salt into s from ip_salt where day = current_date;
  v_ip   := encode(sha256(convert_to(coalesce(p_ip, '?') || '|' || s, 'UTF8')), 'hex');
  v_to   := encode(sha256(convert_to('m|' || lower(p_email) || '|' || s, 'UTF8')), 'hex');
  v_code := encode(sha256(convert_to('c|' || p_hash || '|' || s, 'UTF8')), 'hex');
  if _count('mail', null, interval '1 day') + n > _limit('mail_global_day') then return 'limite_dia'; end if;
  if _count('mail_ip', v_ip, interval '1 hour') >= _limit('mail_per_ip_hour')
     or _count('mail_ip', v_ip, interval '1 day') >= _limit('mail_per_ip_day')
     or _count('mail_code', v_code, interval '1 day') >= _limit('mail_per_code_day')
     or _count('mail_to', v_to, interval '1 day') >= _limit('mail_per_dest_day') then return 'limite'; end if;
  insert into rate_events(ip, kind) values (v_ip, 'mail_ip'), (v_code, 'mail_code'), (v_to, 'mail_to');
  insert into rate_events(ip, kind) select '-', 'mail' from generate_series(1, n);
  return 'ok';
end $f$;
revoke all on function public.mail_gate(text, text, text, integer) from public, anon, authenticated;
grant execute on function public.mail_gate(text, text, text, integer) to service_role;
