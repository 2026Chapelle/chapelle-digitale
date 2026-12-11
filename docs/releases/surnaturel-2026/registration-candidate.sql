-- CANDIDATE ONLY. Apply in the isolated Citadelle local lab after explicit approval.
-- Existing contact registry; no new contacts table, no production execution here.
begin;
-- Campaign rows must not be insertable/readable/updatable/deletable directly by browser roles.
-- Restrictive policy composes with the existing permissive forms_insert policy.
create policy surnaturel_2026_server_only on chapelle.form_submissions
  as restrictive for all to anon, authenticated
  using (form_slug <> 'campaign:surnaturel-2026')
  with check (form_slug <> 'campaign:surnaturel-2026');
create unique index surnaturel_2026_phone_unique
  on chapelle.form_submissions (telephone)
  where form_slug = 'campaign:surnaturel-2026';
create function chapelle.register_surnaturel_2026(p_name text,p_phone text,p_country text,p_consent boolean)
returns boolean
language plpgsql security invoker set search_path = ''
as $$
begin
  if p_name is null or char_length(btrim(p_name)) not between 2 and 100
    or p_country is null or char_length(btrim(p_country)) not between 2 and 80
    or p_name ~ '[[:cntrl:]<>]' or p_country ~ '[[:cntrl:]<>]'
    or p_phone is null or p_phone !~ '^\+[1-9][0-9]{7,14}$'
    or p_consent is distinct from true then
    raise exception 'invalid registration' using errcode = '22023';
  end if;
  insert into chapelle.form_submissions(form_slug,telephone,source,payload)
  values ('campaign:surnaturel-2026',p_phone,'surnaturel-2026',
    jsonb_build_object('prenom',btrim(p_name),'nom_complet',btrim(p_name),'pays',btrim(p_country),
    'stage','contact','consent_programme',true,'consent_version','surnaturel-2026-v1','consent_at',now()))
  on conflict (telephone) where form_slug = 'campaign:surnaturel-2026' do nothing;
  return true;
end;
$$;
revoke all on function chapelle.register_surnaturel_2026(text,text,text,boolean) from public, anon, authenticated;
grant execute on function chapelle.register_surnaturel_2026(text,text,text,boolean) to service_role;
commit;
