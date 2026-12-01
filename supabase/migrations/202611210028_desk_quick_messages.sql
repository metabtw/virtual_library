create function public.is_desk_message(code text)
returns boolean language sql immutable strict set search_path = '' as $$
  select code in (
    'good-work', 'easy-work', 'good-luck', 'great-focus', 'keep-going',
    'nice-work', 'welcome', 'study-together', 'enjoy-break', 'see-you'
  )
$$;
revoke all on function public.is_desk_message(text) from public, anon, authenticated, service_role;

alter table public.desk_reactions
  drop constraint desk_reactions_kind_check,
  add constraint desk_reactions_kind_check check (kind in ('coffee', 'clap') or public.is_desk_message(kind));

alter function public.library_action(uuid, text, jsonb) rename to library_before_desk_messages;
revoke all on function public.library_before_desk_messages(uuid, text, jsonb) from public, anon, authenticated, service_role;

create function public.library_action(actor uuid, action text, payload jsonb default '{}')
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  sends_message boolean := action = 'react' and payload->>'kind' = 'message';
  snapshot jsonb;
  code text := payload->>'message';
  peer uuid;
  room_key text;
  observed bigint;
  reactions jsonb;
  messages jsonb;
begin
  if sends_message then
    if code is null or not public.is_desk_message(code) then return '{"error":"invalidReaction"}'; end if;
    perform pg_advisory_xact_lock(hashtextextended('user:' || actor::text, 0));
  end if;

  snapshot := public.library_before_desk_messages(actor, case when sends_message then 'state' else action end, payload);
  if snapshot ? 'error' then return snapshot; end if;
  if sends_message then
    if jsonb_typeof(snapshot->'profile') is distinct from 'object' then return '{"error":"profileRequired"}'; end if;
    if snapshot#>>'{session,state}' = 'active' and snapshot#>>'{session,paused_at}' is null then
      return '{"error":"working"}';
    end if;
    room_key := snapshot#>>'{profile,room}';
    observed := (snapshot->>'now')::bigint;
    select m.user_id into peer from public.room_members m
      where m.room = room_key and m.user_id <> actor and m.desk_ref::text = payload->>'desk'
        and m.seen > observed - 15000;
    if peer is null then return '{"error":"reactionUnavailable"}'; end if;
    if not public.accepts_reader_interaction(peer) then return '{"error":"interactionUnavailable"}'; end if;
    insert into public.desk_reactions (from_user, to_user, room_id, kind, created_ms)
      values (actor, peer, room_key, code, observed)
      on conflict (from_user) do update set to_user = excluded.to_user, room_id = excluded.room_id,
        kind = excluded.kind, created_ms = excluded.created_ms, id = gen_random_uuid()
      where public.desk_reactions.created_ms <= excluded.created_ms - 4000;
    if not found then return '{"error":"reactionSlowDown"}'; end if;
  end if;

  -- Keep the existing reaction feed compatible with older apps. Reuse its room, time and quiet-mode checks.
  if snapshot ? 'reactions' then
    select
      coalesce(jsonb_agg(entry order by position)
        filter (where entry->>'kind' in ('coffee', 'clap')), '[]'),
      coalesce(jsonb_agg((entry - 'kind') || jsonb_build_object('code', entry->'kind') order by position)
        filter (where public.is_desk_message(entry->>'kind')), '[]')
    into reactions, messages
    from jsonb_array_elements(snapshot->'reactions') with ordinality as feed(entry, position);
    snapshot := snapshot || jsonb_build_object('reactions', reactions, 'quickMessages', messages);
  end if;
  return snapshot;
end;
$$;
revoke all on function public.library_action(uuid, text, jsonb) from public, anon, authenticated, service_role;
grant execute on function public.library_action(uuid, text, jsonb) to service_role;
