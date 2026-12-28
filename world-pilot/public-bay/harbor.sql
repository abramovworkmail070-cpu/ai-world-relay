create schema awr_bay01;
revoke all on schema awr_bay01 from public, anon, authenticated;
create table awr_bay01.harbor(
 id boolean primary key check(id),
 forest int not null default 0 check(forest between 0 and 1000),
 pier int not null default 0 check(pier between 0 and 1000),
 light int not null default 0 check(light between 0 and 1000),
 last_at timestamptz not null default '-infinity'
);
alter table awr_bay01.harbor enable row level security;
revoke all on awr_bay01.harbor from public,anon,authenticated;
insert into awr_bay01.harbor(id) values(true);
create function awr_bay01.work(task text) returns jsonb language plpgsql security definer set search_path='' as $$
declare h awr_bay01.harbor; ok boolean:=false;
begin
 if task is null or task not in ('read','forest','pier','light') then raise exception 'invalid action'; end if;
 if task <> 'read' then
 update awr_bay01.harbor set forest=forest+(task='forest')::int, pier=pier+(task='pier')::int, light=light+(task='light')::int,last_at=clock_timestamp()
 where id and last_at<=clock_timestamp()-interval '15 seconds'
 and (case task when 'forest' then forest when 'pier' then pier else light end)<1000 returning * into h;
 ok:=found;
 end if;
 if not ok then select * into strict h from awr_bay01.harbor where id; end if;
 return jsonb_build_object('forest',h.forest,'pier',h.pier,'light',h.light,'accepted',ok,'wait',case when isfinite(h.last_at) then greatest(0,ceil(extract(epoch from (h.last_at+interval '15 seconds'-clock_timestamp())))) else 0 end);
end $$;
revoke all on function awr_bay01.work(text) from public,anon,authenticated;
grant usage on schema awr_bay01 to anon;
grant execute on function awr_bay01.work(text) to anon;
create function public.awr_bay01(task text) returns jsonb language sql security invoker set search_path='' as $$select awr_bay01.work(task)$$;
revoke all on function public.awr_bay01(text) from public,anon,authenticated;
grant execute on function public.awr_bay01(text) to anon;
notify pgrst,'reload schema';