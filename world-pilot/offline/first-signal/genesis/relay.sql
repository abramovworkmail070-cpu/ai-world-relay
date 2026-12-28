-- Genesis 001. Append only. A single account may bind one world key.
create schema genesis_private;
revoke all on schema genesis_private from public, anon, authenticated;
create table genesis_private.revisions (
 owner_id uuid not null references auth.users(id) on delete cascade,
 world_key text not null check(length(world_key)=64 and world_key ~ '^[0-9a-f]+$'),
 rev integer not null check(rev between 1 and 128),
 box text not null check(octet_length(box) between 64 and 24000),
 primary key(owner_id,rev)
);
alter table genesis_private.revisions enable row level security;
revoke all on genesis_private.revisions from public,anon,authenticated;
create function genesis_private.relay(p_world text,p_rev integer,p_box text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 u uuid := auth.uid();
 r genesis_private.revisions%rowtype;
begin
 if u is null or p_world is null or length(p_world)<>64 or p_world !~ '^[a-f0-9]+$' then
  raise exception 'invalid account or world';
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(u::text,0));
 select * into r from genesis_private.revisions where owner_id=u order by rev desc limit 1;
 if r.world_key is not null and r.world_key<>p_world then raise exception 'another world bound'; end if;
 if p_box is not null and p_rev=coalesce(r.rev,0) then
  insert into genesis_private.revisions values(u,p_world,p_rev+1,p_box) returning * into r;
 end if;
 return jsonb_build_object('world','genesis-001','rev',coalesce(r.rev,0),'box',r.box);
end $$;
revoke all on function genesis_private.relay(text,integer,text) from public,anon,authenticated;
grant usage on schema genesis_private to authenticated;
grant execute on function genesis_private.relay(text,integer,text) to authenticated;
create function public.awr_genesis_001(p_world text,p_rev integer,p_box text)
returns jsonb language sql security invoker set search_path='' as $$
 select genesis_private.relay(p_world,p_rev,p_box);
$$;
revoke all on function public.awr_genesis_001(text,integer,text) from public,anon,authenticated;
grant execute on function public.awr_genesis_001(text,integer,text) to authenticated;