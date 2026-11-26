create table if not exists public.farmer_records (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  mobile text not null default '',
  first_name text not null default '',
  last_name text not null default '',
  province text not null default '',
  municipality text not null default '',
  farm_name text not null default '',
  profile jsonb not null default '{}'::jsonb,
  farm_info jsonb not null default '{}'::jsonb,
  uploaded_files jsonb not null default '[]'::jsonb,
  status text not null default 'Pending Verification'
    check (status in ('Registered', 'Pending Verification', 'Under Review')),
  registration_progress integer not null default 0
    check (registration_progress between 0 and 100),
  readiness_score integer not null default 0
    check (readiness_score between 0 and 100),
  readiness_level text not null default 'Needs Improvement',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.farmer_records enable row level security;

revoke all on public.farmer_records from anon, authenticated;
grant select on public.farmer_records to authenticated;
grant update (
  mobile,
  first_name,
  last_name,
  province,
  municipality,
  farm_name,
  status,
  profile,
  farm_info,
  uploaded_files,
  registration_progress,
  readiness_score,
  readiness_level
) on public.farmer_records to authenticated;

drop policy if exists "Farmers can read their own record" on public.farmer_records;
create policy "Farmers can read their own record"
  on public.farmer_records for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Farmers can update their own record" on public.farmer_records;
create policy "Farmers can update their own record"
  on public.farmer_records for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create or replace function public.update_farmer_record_timestamp()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists farmer_records_updated_at on public.farmer_records;
create trigger farmer_records_updated_at
before update on public.farmer_records
for each row execute function public.update_farmer_record_timestamp();

create or replace function public.create_farmer_record_for_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  given_name text := coalesce(new.raw_user_meta_data ->> 'first_name', '');
  family_name text := coalesce(new.raw_user_meta_data ->> 'last_name', '');
  phone_number text := coalesce(new.raw_user_meta_data ->> 'mobile', '');
  user_email text := coalesce(new.email, '');
begin
  insert into public.farmer_records (
    user_id,
    email,
    mobile,
    first_name,
    last_name,
    province,
    municipality,
    farm_name,
    profile,
    farm_info
  )
  values (
    new.id,
    user_email,
    phone_number,
    given_name,
    family_name,
    'Gauteng',
    'City of Johannesburg Metropolitan Municipality',
    case when given_name = '' then '' else given_name || '''s Farm' end,
    case when new.email_confirmed_at is null then 'Pending Verification' else 'Registered' end,
    jsonb_build_object(
      'id', new.id,
      'userId', new.id,
      'firstName', given_name,
      'lastName', family_name,
      'gender', 'Prefer not to say',
      'dateOfBirth', '',
      'mobileNumber', phone_number,
      'emailAddress', user_email,
      'province', 'Gauteng',
      'municipality', 'City of Johannesburg Metropolitan Municipality',
      'physicalAddress', '',
      'updatedAt', now()
    ),
    jsonb_build_object(
      'id', new.id,
      'farmerProfileId', new.id,
      'farmName', case when given_name = '' then '' else given_name || '''s Farm' end,
      'farmType', 'Vegetable Farming',
      'produceType', '[]'::jsonb,
      'yearsExperience', 0,
      'numberOfEmployees', 0,
      'estimatedMonthlyProduction', '',
      'farmingMethod', 'Open Field',
      'marketsCurrentlySupplying', '',
      'certifications', '[]'::jsonb,
      'waterDepartmentRegistrationStatus', null,
      'waterDepartmentRegistrationNumber', '',
      'waterUseAuthorizationNumber', '',
      'updatedAt', now(),
      'fixedStructures', '[]'::jsonb,
      'machineryVehicles', '[]'::jsonb,
      'irrigationSystems', '[]'::jsonb,
      'waterInfrastructure', '[]'::jsonb,
      'implementsEquipment', '[]'::jsonb,
      'otherAssets', jsonb_build_object(
        'hasDipTank', false,
        'govtSupport', '[]'::jsonb,
        'otherAssets', '[]'::jsonb
      ),
      'deRiskingPartners', '[]'::jsonb,
      'governmentSupport', '[]'::jsonb
    )
  )
  on conflict (user_id) do nothing;

  return new;
end;
$$;

revoke all on function public.create_farmer_record_for_auth_user() from public, anon, authenticated;
drop trigger if exists on_auth_user_created_farmer_record on auth.users;
create trigger on_auth_user_created_farmer_record
after insert on auth.users
for each row execute function public.create_farmer_record_for_auth_user();

create or replace function public.mark_farmer_email_verified()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email_confirmed_at is not null and old.email_confirmed_at is null then
    update public.farmer_records
    set status = 'Registered'
    where user_id = new.id and status = 'Pending Verification';
  end if;
  return new;
end;
$$;

revoke all on function public.mark_farmer_email_verified() from public, anon, authenticated;
drop trigger if exists on_auth_user_email_verified on auth.users;
create trigger on_auth_user_email_verified
after update of email_confirmed_at on auth.users
for each row execute function public.mark_farmer_email_verified();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('farmer-uploads', 'farmer-uploads', false, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Farmers can upload to their own folder" on storage.objects;
create policy "Farmers can upload to their own folder"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'farmer-uploads'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

drop policy if exists "Farmers can read files in their own folder" on storage.objects;
create policy "Farmers can read files in their own folder"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'farmer-uploads'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

drop policy if exists "Farmers can delete files in their own folder" on storage.objects;
create policy "Farmers can delete files in their own folder"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'farmer-uploads'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );
