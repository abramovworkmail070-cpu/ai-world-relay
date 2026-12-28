begin;
set local role anon;
do $$
declare a jsonb; b jsonb;
begin
 a:=public.awr_bay01('read');
 b:=public.awr_bay01('forest');
 if (b->>'forest')::int<>(a->>'forest')::int+1 or not (b->>'accepted')::boolean or (public.awr_bay01('pier')->>'accepted')::boolean then raise exception 'counter'; end if;
 begin perform public.awr_bay01('delete');raise exception 'unexpected';exception when raise_exception then if sqlerrm<>'invalid action' then raise;end if;end;
 if has_table_privilege('anon','awr_bay01.harbor','UPDATE') or has_table_privilege('anon','public.awr_homes','SELECT') or has_table_privilege('anon','public.awr_vault_v1','SELECT') then raise exception 'access';end if;
end $$;
rollback;