-- =============================================================================
-- Tandartspraktijk de Tandenborstel: de tabellen
--
-- Twee tabellen: behandelingen, en de afspraken die patiënten daarvoor maken.
-- Patiënten boeken zonder account, dus hun naam en e-mailadres staan direct
-- in afspraken.
--
-- Uitvoeren: plak dit bestand in de SQL Editor van Supabase en klik op Run.
-- Voer daarna supabase/seed.sql uit voor testgegevens.
-- =============================================================================

create table public.behandelingen (
    id    bigint generated always as identity primary key,
    slug  text not null unique,   -- voor de url, bijv. "bleken" in /afspraken/maken/bleken
    type  text not null,          -- de naam die de patiënt ziet, bijv. "Tanden bleken"
    duur  integer not null        -- in minuten
);

create table public.afspraken (
    id              bigint generated always as identity primary key,
    behandeling_id  bigint not null references public.behandelingen (id),
    datum           date not null,
    tijd            time not null,
    naam            text not null,
    email           text not null,
    aangemaakt_op   timestamptz not null default now(),

    -- Er is één behandelstoel: op elk tijdstip kan maar één afspraak staan.
    -- Probeert iemand een tijd te boeken die al bezet is, dan weigert de
    -- database dat met foutcode 23505.
    unique (datum, tijd)
);

-- -----------------------------------------------------------------------------
-- Toegang voor de app
--
-- Sinds 2026 maakt Supabase tabellen die je met SQL aanmaakt niet meer
-- automatisch bereikbaar via de API. De app gebruikt de publishable key, dus
-- de rol anon. Die mag behandelingen lezen, en afspraken lezen en toevoegen.
--
-- Let op: Row Level Security staat in deze les nog uit. Iedereen met de
-- publishable key kan dus alle afspraken lezen, ook namen en e-mailadressen.
-- Gebruik daarom alleen fictieve gegevens. Volgende les zet je RLS aan.
-- -----------------------------------------------------------------------------

grant select on public.behandelingen to anon;
grant select, insert on public.afspraken to anon;
