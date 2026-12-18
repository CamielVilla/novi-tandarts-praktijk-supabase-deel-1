-- Testgegevens. Voer dit uit na supabase/migrations/20261014120000_afspraken_schema.sql.
-- Gebruik uitsluitend fictieve gegevens.

insert into public.behandelingen (slug, type, duur) values
    ('controle', 'Periodieke controle', 30),
    ('bleken', 'Tanden bleken', 60),
    ('klacht', 'Pijn of klacht', 30);

insert into public.afspraken (behandeling_id, datum, tijd, naam, email)
select b.id, a.datum::date, a.tijd::time, a.naam, a.email
from (values
    ('controle', '2026-09-14', '09:00', 'Anna de Boer', 'anna.deboer@voorbeeld.nl'),
    ('bleken',   '2026-09-14', '10:00', 'Bram Visser',  'bram.visser@voorbeeld.nl'),
    ('klacht',   '2026-09-15', '09:30', 'Chantal Smit', 'chantal.smit@voorbeeld.nl'),
    ('controle', '2026-09-16', '11:00', 'Daan Mulder',  'daan.mulder@voorbeeld.nl')
) as a (behandeling, datum, tijd, naam, email)
join public.behandelingen b on b.slug = a.behandeling;
