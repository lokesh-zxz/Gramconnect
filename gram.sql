create schema gc_private;
revoke all on schema gc_private from public,anon,authenticated;
create table gc_private.profiles(uid uuid primary key references auth.users on delete cascade, payload bytea not null, rev bigint not null);
create table gc_private.gates(id uuid primary key default gen_random_uuid(),uid uuid references auth.users on delete cascade, started timestamptz default now(), verified uuid unique references auth.sessions on delete cascade);
alter table gc_private.profiles enable row level security;
alter table gc_private.gates enable row level security;
do $$ begin perform vault.create_secret(encode(extensions.gen_random_bytes(32),'hex'),'gram_v4_profile'); end $$;
create function public.gram_gate(action text, ticket uuid default null, body jsonb default null, revision bigint default 0) returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); s uuid:=(auth.jwt()->>'session_id')::uuid; k text; r bigint; p bytea;
begin
if u is null or not exists(select 1 from auth.sessions where id=s and user_id=u and created_at>now()-interval '1 hour' and (not_after is null or not_after>now())) then raise exception 'Sign in again';end if;
if action='start' then
 if not exists(select 1 from auth.mfa_amr_claims where session_id=s and authentication_method in ('oauth','password','signup') and created_at>now()-interval '5 minutes') then raise exception 'Fresh login required';end if;
 delete from gc_private.gates where started<now()-interval '2 hours';
 insert into gc_private.gates(uid) values(u) returning id into ticket;
 return to_jsonb(ticket);
end if;
if action='verify' then
 update gc_private.gates g set verified=s where g.id=ticket and g.uid=u and verified is null and started>now()-interval '10 minutes' and exists(select 1 from auth.mfa_amr_claims where session_id=s and authentication_method='otp' and created_at>=g.started);
 if not found then raise exception 'Code required'; end if;
 return 'true'::jsonb;
end if;
if not exists(select 1 from gc_private.gates where verified=s and uid=u) then raise exception 'Verification required';end if;
select decrypted_secret into strict k from vault.decrypted_secrets where name='gram_v4_profile';
k:=k||u::text;
perform pg_advisory_xact_lock(hashtextextended(u::text,0));
select rev,payload into r,p from gc_private.profiles where uid=u;
if action='read' then return jsonb_build_object('revision',coalesce(r,0),'value',case when p is null then '{}'::jsonb else extensions.pgp_sym_decrypt(p,k)::jsonb end);end if;
if revision is distinct from coalesce(r,0) then raise exception 'Reload profile';end if;
if action='delete' then delete from gc_private.profiles where uid=u;return '0'::jsonb;end if;
if action!='save' or action is null or jsonb_typeof(body) is distinct from 'object' or length(body::text)>32000 or coalesce(trim(body->>'full'),'')='' then raise exception 'Invalid profile';end if;
insert into gc_private.profiles values(u,extensions.pgp_sym_encrypt(body::text,k,'cipher-algo=aes256'),revision+1) on conflict(uid) do update set payload=excluded.payload,rev=excluded.rev;
return to_jsonb(revision+1);
end $$;
revoke all on function public.gram_gate(text,uuid,jsonb,bigint) from public,anon;
grant execute on function public.gram_gate(text,uuid,jsonb,bigint) to authenticated;
