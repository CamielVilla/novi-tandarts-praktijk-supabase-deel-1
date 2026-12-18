# Huiswerkopdracht – Van ERD naar een werkende Supabase-database

## Casus

In de les over database modelling heb je een datamodel ontworpen voor een tandartspraktijk. Je hebt requirements opgesteld, entiteiten en relaties bepaald, een ERD gemaakt en de bijbehorende SQL-statements geschreven.

In deze opdracht ga je jouw ontwerp daadwerkelijk implementeren met Supabase en koppelen aan een Next.js-applicatie.

Het doel is om gegevens vanuit je database op te halen, weer te geven en nieuwe gegevens toe te voegen.

## Startpunt

Je bouwt verder op de tandartspraktijk uit de vorige lessen. Je kunt al een behandeling kiezen, een dag en een tijd selecteren en een formulier invullen. Maar alle gegevens zijn nog **hardcoded**: de behandelingen staan in een lijst in de code, alle tijden zijn altijd vrij en een afspraak wordt nergens opgeslagen.

In deze opdracht vervang je dat door een echte database. Alle plekken die je moet aanpassen, zijn gemarkeerd met `TODO stap …`:

| Stap | Bestand | Wat er nu gebeurt |
|---|---|---|
| 3 | `lib/supabase/server.ts` | Er is nog geen Supabase-client. |
| 4 | `lib/behandelingen.ts` | `getBehandelingen()` en `getBehandeling()` geven een hardcoded lijst terug. |
| 4 | `lib/afspraken.ts` | `getBeschikbareTijden()` geeft altijd alle tijden terug. |
| 5 | `lib/afspraken.ts` | `boekAfspraak()` slaat nog niets op en geeft een foutmelding. |

De pagina's, formulieren, kalender en foutmeldingen zijn al klaar. Die gebruiken alleen de functies uit `lib/`. Als jij die functies aan Supabase koppelt, werkt de rest vanzelf.

### Applicatie starten

```bash
npm install
npm run dev
```

Open [http://localhost:3000/afspraken](http://localhost:3000/afspraken) en klik door naar een behandeling.

## Opdracht

Doorloop het volledige proces: **ERD** → **Supabase** → **Next.js** → **data ophalen** → **data toevoegen**.

### Stap 1. Database aanmaken in Supabase

Maak een nieuw project aan in [Supabase](https://supabase.com/). Zorg dat je overal Row Level Security **uit** hebt staan. Dat gaan we de volgende les implementeren.

1. Maak alle tabellen uit je ERD aan.
2. Gebruik hiervoor de Table Editor of de SQL Editor.
3. Zorg dat de juiste datatypes, primary keys en foreign keys zijn ingesteld.
4. Controleer of de relaties tussen je tabellen correct werken.

Je mag je oorspronkelijke datamodel aanpassen als je tijdens de implementatie verbeterpunten ontdekt.

De app heeft in elk geval nodig:
- **behandelingen** met een naam, een duur in minuten en een korte naam voor in de url (bijv. `bleken` voor `/afspraken/maken/bleken`);
- **afspraken** met een behandeling, een datum, een tijd en de naam en het e-mailadres van de patiënt.

Tip: met `unique (datum, tijd)` in je tabel `afspraken` voorkomt de database dat twee mensen hetzelfde tijdstip boeken.

**Voorbeeld:** in `supabase/migrations/20261014120000_afspraken_schema.sql` staan de SQL-statements voor deze twee tabellen, met de rechten voor de app. Je kunt ze in de SQL Editor uitvoeren, of ze vergelijken met de tabellen uit je eigen ERD. Gebruik je je eigen tabellen met andere namen, pas dan de queries in `lib/` daarop aan.

> **Let op:** sinds 2026 maakt Supabase tabellen die je met SQL aanmaakt niet meer automatisch bereikbaar voor je app. Krijg je in stap 4 de foutmelding *permission denied for table …*? Geef dan de rol `anon` rechten op je tabellen, bijvoorbeeld `grant select on public.behandelingen to anon;` en `grant select, insert on public.afspraken to anon;`. Kijk in de [changelog van Supabase](https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically) voor uitleg.

### Stap 2. Testgegevens toevoegen

Vul je database met een aantal fictieve gegevens. Denk bijvoorbeeld aan patiënten, tandartsen, afspraken en behandelingen. Zorg dat je voldoende gegevens hebt om de relaties tussen je tabellen te kunnen testen.

**Let op:** gebruik uitsluitend fictieve patiëntgegevens.

Gebruik je de voorbeeldtabellen? Dan kun je `supabase/seed.sql` uitvoeren in de SQL Editor: dat maakt drie behandelingen en een paar afspraken aan.

### Stap 3. Supabase koppelen aan Next.js

Maak een nieuwe Next.js-applicatie aan of gebruik een bestaand project.

1. Installeer de benodigde Supabase-library (`@supabase/supabase-js`).
2. Maak verbinding met je Supabase-project via environment variables in `.env.local`.
3. Maak een Supabase-client waarmee je databasequeries kunt uitvoeren.
4. Controleer of de verbinding werkt.

Gebruik hiervoor de officiële documentatie: [Supabase – Next.js Quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)

In dit project maak je de client in `lib/supabase/server.ts`. Zet de gegevens van je project (Project Settings > API Keys) in een bestand `.env.local` in de hoofdmap:

```bash
NEXT_PUBLIC_SUPABASE_URL="https://<project-ref>.supabase.co"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sb_publishable_..."
```

`.env.local` staat in `.gitignore` en komt dus nooit in je repository. Gebruik de **publishable key**, niet de secret key: de secret key omzeilt alle beveiliging en hoort niet in een frontend-project.

### Stap 4. Data ophalen en weergeven

Haal gegevens op uit minimaal twee verschillende tabellen en toon deze in je Next.js-applicatie. Bijvoorbeeld:

- een overzicht van alle patiënten;
- een overzicht van geplande afspraken;
- een overzicht van behandelingen.

Zorg dat de gegevens dynamisch vanuit Supabase worden opgehaald en niet hardcoded in je applicatie staan.

**Extra uitdaging:** toon gegevens uit gerelateerde tabellen, bijvoorbeeld de naam van de patiënt en de tandarts bij een afspraak.

In dit project begin je met de TODO's in `lib/behandelingen.ts` en `getBeschikbareTijden()` in `lib/afspraken.ts`. Als die werken, haalt `/afspraken/maken/bleken` zijn gegevens uit Supabase, verdwijnen bezette tijden uit de kalender en geeft `/afspraken/maken/fietsen` een 404. Voor de overzichten maak je zelf een nieuwe pagina.

### Stap 5 (bonus). Data toevoegen

Maak minimaal één formulier waarmee je nieuwe gegevens aan de database kunt toevoegen. Bijvoorbeeld:

- een vakantieperiode van een tandarts;
- een behandeling.

Zorg dat:

- de gebruiker gegevens kan invoeren;
- de gegevens worden opgeslagen in Supabase;
- de nieuwe gegevens zichtbaar worden in je applicatie;
- er een duidelijke melding verschijnt wanneer het opslaan lukt of mislukt.

In dit project is het afspraakformulier er al: bouw `boekAfspraak()` in `lib/afspraken.ts`. De meldingen voor "gelukt", "tijd net vergeven" en een leeg veld staan al klaar in de Server Action.

### Stap 6 (bonus). Testen en controleren

Controleer of je applicatie correct werkt. Test minimaal de volgende situaties:

- Worden de gegevens uit Supabase correct weergegeven?
- Kun je nieuwe gegevens toevoegen?
- Zijn de toegevoegde gegevens daadwerkelijk zichtbaar in Supabase?
- Wat gebeurt er als je een verplicht veld leeg laat?
- Blijven de relaties tussen de tabellen intact?

### Inleveren

Lever de volgende onderdelen in:

1. Een link naar je GitHub-repository met de Next.js-applicatie.
2. Een screenshot van je tabellen en relaties in Supabase. Die vind je onder **Database > Schema Visualizer**.
# novi-tandarts-praktijk-supabase-deel-1
