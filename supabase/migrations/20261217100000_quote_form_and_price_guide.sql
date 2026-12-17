-- Short quote form: postcode is no longer required.
alter table public.enquiries alter column postcode drop not null;
drop policy if exists "enquiries public insert" on public.enquiries;
create policy "enquiries public insert" on public.enquiries for insert to anon, authenticated
  with check (status = 'new' and customer_id is null and internal_notes is null
    and (postcode is null or char_length(postcode) between 5 and 8)
    and char_length(coalesce(name, '')) between 1 and 120
    and char_length(coalesce(message, '')) <= 2000);
