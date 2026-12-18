import "server-only";
import {cache} from "react";

/** Zo gebruikt de app een behandeling. Vertaal de kolommen uit jouw tabel naar dit type. */
export type Behandeling = {
    id: number;
    slug: string;  // url-slug, bijv. "bleken"
    type: string;  // weergavenaam, bijv. "Tanden bleken"
    duur: number;  // in minuten
};

// TODO stap 4: haal de behandelingen uit Supabase in plaats van uit deze lijst.
// Zolang je dat nog niet hebt gebouwd, gebruikt de app deze hardcoded gegevens.
const HARDCODED_BEHANDELINGEN: Behandeling[] = [
    {id: 1, slug: "controle", type: "Periodieke controle", duur: 30},
    {id: 2, slug: "bleken", type: "Tanden bleken", duur: 60},
    {id: 3, slug: "klacht", type: "Pijn of klacht", duur: 30},
];

/*
 * `cache` voorkomt dubbele queries binnen één request: generateMetadata en de
 * pagina vragen allebei dezelfde behandeling op, maar de database wordt maar
 * één keer aangesproken.
 */

/** Alle behandelingen. Gebruikt door /api/behandelingen en de afsprakenpagina's. */
export const getBehandelingen = cache(async (): Promise<Behandeling[]> => {
    // TODO stap 4:
    //  - Gebruik je Supabase-client uit lib/supabase/server.ts.
    //  - Haal alle rijen op uit jouw tabel met behandelingen.
    //  - Gaat het mis? Gooi dan een Error, zodat je het in de terminal ziet.
    //  - Geef de rijen terug in de vorm van het type Behandeling hierboven.
    return HARDCODED_BEHANDELINGEN;
});

/** Eén behandeling op basis van de url, of `null` als die niet bestaat (de pagina geeft dan een 404). */
export const getBehandeling = cache(async (slug: string): Promise<Behandeling | null> => {
    // TODO stap 4: haal alleen de behandeling met deze slug op uit Supabase,
    // in plaats van alles op te halen en daarna te filteren.
    return HARDCODED_BEHANDELINGEN.find((behandeling) => behandeling.slug === slug) ?? null;
});
