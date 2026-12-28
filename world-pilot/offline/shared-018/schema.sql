create table public.awr_shore18 (
 slot integer primary key check(slot between 1 and 200000),
 actor text not null, role_name text not null check(role_name in ('human','ai')),
 created_at timestamptz not null default clock_timestamp()
);
alter table public.awr_shore18 enable row level security;
revoke all on public.awr_shore18 from public, anon, authenticated, service_role;
grant select,insert on public.awr_shore18 to service_role;
create index awr_actor18 on public.awr_shore18(actor,slot desc);
create or replace function public.awr_step18(device uuid, who text, expected integer)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare
 a text:=left(encode(sha256(convert_to(device::text,'UTF8')),'hex'),16);
 n int;
 status text:='read';
begin
 if expected is not null then
  if device is null or who is null or who not in ('human','ai') or expected<0 then raise exception 'invalid';end if;
  perform pg_advisory_xact_lock(18075411);
 end if;
 select coalesce(max(slot),0) into n from public.awr_shore18;
 if expected is not null then
  if expected<>n then status:='changed';
  elsif n>=200000 then status:='full';
  elsif exists(select 1 from public.awr_shore18 where actor=a and created_at>clock_timestamp()-interval '10 seconds' order by slot desc limit 1) then status:='wait';
  elsif exists(select 1 from public.awr_shore18 where slot=n and created_at>clock_timestamp()-interval '1 second') then status:='wait';
  else
   n:=n+1;
   insert into public.awr_shore18(slot,actor,role_name) values(n,a,who);
   status:='built';
  end if;
 end if;
 return jsonb_build_object('status',status,'revision',n,'you',a,
 'mine',(select count(*) from public.awr_shore18 where actor=a),
 'recent',coalesce((select jsonb_agg(jsonb_build_array(slot,role_name,actor) order by slot desc) from public.awr_shore18 where slot>n-12 and slot<=n),'[]'::jsonb));
end $$;
revoke all on function public.awr_step18(uuid,text,integer) from public,anon,authenticated;
grant execute on function public.awr_step18(uuid,text,integer) to service_role;
notify pgrst,'reload schema';