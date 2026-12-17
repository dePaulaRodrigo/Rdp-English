-- Four Words — o servidor junta o progresso ao salvar (17/12/2026)
-- Rodar uma vez no SQL Editor do Supabase. Pode ser rodado de novo sem problema.
-- Substitui a save_session de supabase-limite-sessao.sql (mantém o limite de 800 KB).
--
-- Por quê: antes, o site lia a sessão, juntava com o progresso local e gravava tudo.
-- Se dois aparelhos (ou duas abas) salvassem quase ao mesmo tempo, o segundo apagava
-- o exercício que o primeiro tinha acabado de gravar. Agora a junção acontece dentro do banco,
-- com a linha travada (FOR UPDATE): nenhum salvamento se perde, e o site economiza uma ida ao servidor.
--
-- Regras (as mesmas da função merge do site):
--   * em cada exercício, vale a versão alterada por último (campo t); a melhor nota (best) é a maior das duas;
--   * prefs e placement: vale a mais recente (campo t);
--   * levels: início mais antigo, nível atual mais recente, histórico unido (últimos 30).

create or replace function public._jnum(j jsonb) returns numeric
language sql immutable set search_path = public as $$
  select case when jsonb_typeof(j) = 'number' then j::text::numeric end
$$;

create or replace function public._merge_levels(a jsonb, b jsonb) returns jsonb
language plpgsql immutable set search_path = public as $$
declare o jsonb := '{}'; v jsonb;
begin
  if a is null or jsonb_typeof(a) <> 'object' then return b; end if;
  if b is null or jsonb_typeof(b) <> 'object' then return a; end if;
  select s into v from (values (a->'start'), (b->'start')) t(s)
    where jsonb_typeof(s) = 'object' and jsonb_typeof(s->'at') = 'string' order by s->>'at' asc limit 1;
  if v is not null then o := o || jsonb_build_object('start', v); end if;
  v := null;
  select s into v from (values (a->'cur'), (b->'cur')) t(s)
    where jsonb_typeof(s) = 'object' and jsonb_typeof(s->'at') = 'string'
    order by s->>'at' desc, coalesce(_jnum(s->'t'), 0) desc limit 1;
  if v is not null then o := o || jsonb_build_object('cur', v); end if;
  v := null;
  select jsonb_agg(e order by at) into v from (
    select e, at from (
      select distinct on (k) e, e->>'at' as at, k from (
        select e, coalesce(e->>'l','') || coalesce(e->>'at','') || coalesce(e->>'src','') as k
        from (select jsonb_array_elements(case when jsonb_typeof(a->'hist') = 'array' then a->'hist' else '[]' end) e
              union all
              select jsonb_array_elements(case when jsonb_typeof(b->'hist') = 'array' then b->'hist' else '[]' end)) u
        where jsonb_typeof(e) = 'object' and jsonb_typeof(e->'at') = 'string'
      ) d order by k
    ) q order by at desc limit 30
  ) z;
  if v is not null and jsonb_array_length(v) > 0 then o := o || jsonb_build_object('hist', v); end if;
  return o;
end $$;

create or replace function public._merge_session(a jsonb, b jsonb) returns jsonb
language plpgsql immutable set search_path = public as $$
declare o jsonb; lid text; eid text; x jsonb; y jsonb; m jsonb; bx numeric; bb numeric; best numeric; ba jsonb; lv jsonb;
begin
  if a is null or jsonb_typeof(a) <> 'object' then return b; end if;
  if b is null or jsonb_typeof(b) <> 'object' then return a; end if;
  o := a;
  if jsonb_typeof(o->'progress') is distinct from 'object' then o := jsonb_set(o, '{progress}', '{}'); end if;
  if jsonb_typeof(b->'progress') = 'object' then
    for lid in select jsonb_object_keys(b->'progress') loop
      continue when jsonb_typeof(b->'progress'->lid) <> 'object';
      if jsonb_typeof(o->'progress'->lid) is distinct from 'object' then o := jsonb_set(o, array['progress', lid], '{}'); end if;
      for eid in select jsonb_object_keys(b->'progress'->lid) loop
        y := b->'progress'->lid->eid; x := o->'progress'->lid->eid;
        continue when jsonb_typeof(y) <> 'object';
        if jsonb_typeof(x) is distinct from 'object' then
          o := jsonb_set(o, array['progress', lid, eid], y); continue;
        end if;
        m := case when coalesce(_jnum(y->'t'), 0) > coalesce(_jnum(x->'t'), 0) then y else x end;
        bx := coalesce(_jnum(x->'best'), -1); bb := coalesce(_jnum(y->'best'), -1); best := greatest(bx, bb);
        if best >= 0 then
          ba := coalesce(case when bx = best then x->'bestAt' else y->'bestAt' end, m->'bestAt');
          m := (m - 'bestAt') || jsonb_build_object('best', best);
          if ba is not null and ba <> 'null'::jsonb then m := m || jsonb_build_object('bestAt', ba); end if;
        end if;
        o := jsonb_set(o, array['progress', lid, eid], m);
      end loop;
    end loop;
  end if;
  if jsonb_typeof(b->'prefs') = 'object' and (jsonb_typeof(o->'prefs') is distinct from 'object'
     or coalesce(_jnum(b->'prefs'->'t'), 0) > coalesce(_jnum(o->'prefs'->'t'), 0)) then
    o := o || jsonb_build_object('prefs', b->'prefs');
  end if;
  if jsonb_typeof(b->'placement') = 'object' and (jsonb_typeof(o->'placement') is distinct from 'object'
     or coalesce(_jnum(b->'placement'->'t'), 0) > coalesce(_jnum(o->'placement'->'t'), 0)) then
    o := o || jsonb_build_object('placement', b->'placement');
  end if;
  lv := _merge_levels(o->'levels', b->'levels');
  if lv is not null then o := o || jsonb_build_object('levels', lv); end if;
  return o;
end $$;

create or replace function public.save_session(p_hash text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare v_old jsonb; v_new jsonb;
begin
  if pg_column_size(p_data) >= 800000 then
    raise exception 'limite: tamanho';
  end if;
  select data into v_old from sessions where code_hash = p_hash for update;
  if not found then return false; end if;
  v_new := _merge_session(v_old, p_data);
  if pg_column_size(v_new) >= 800000 then
    raise exception 'limite: tamanho';
  end if;
  update sessions set data = v_new, updated_at = now() where code_hash = p_hash;
  return true;
end $$;

revoke all on function public._jnum(jsonb) from public, anon, authenticated;
revoke all on function public._merge_levels(jsonb, jsonb) from public, anon, authenticated;
revoke all on function public._merge_session(jsonb, jsonb) from public, anon, authenticated;
revoke all on function public.save_session(text, jsonb) from public;
grant execute on function public.save_session(text, jsonb) to anon, authenticated;
