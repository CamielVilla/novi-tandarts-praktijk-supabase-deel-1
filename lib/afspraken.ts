import "server-only";

/**
 * Data-laag voor afspraken.
 *
 * De pagina's en Server Actions gebruiken alleen de functies uit dit bestand.
 * Hoe je de gegevens in Supabase opslaat, bepaal je zelf (stap 1). Zolang deze
 * functies niet zijn gebouwd, zijn alle tijden vrij en kun je nog niets opslaan.
 */

export type NieuweAfspraak = {
    behandeling: string; // slug
    datum: string;       // ISO-datum, bijv. "2026-09-12"
    tijd: string;        // "HH:MM"
    naam: string;
    email: string;
};

export type GeboekteAfspraak = {
    id: number;
    datum: string;
    tijd: string;
};

/** Het tijdstip is niet (meer) vrij. */
export class TijdNietBeschikbaarError extends Error {
    constructor() {
        super("Dit tijdstip is niet beschikbaar.");
        this.name = "TijdNietBeschikbaarError";
    }
}

/** De behandeling bestaat niet. */
export class OnbekendeBehandelingError extends Error {
    constructor(slug: string) {
        super(`Onbekende behandeling: ${slug}`);
        this.name = "OnbekendeBehandelingError";
    }
}

/** Alle tijden waarop je een afspraak kunt maken. */
export const TIJDSLOTEN: readonly string[] = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];

/**
 * De vrije tijden voor een behandeling op een datum, bijv. ["09:00", "10:30"].
 * De kalender roept dit aan via /api/tijden.
 */
export async function getBeschikbareTijden(behandeling: string, datum: string): Promise<string[]> {
    // TODO stap 4: haal uit Supabase op welke tijden op deze datum al bezet zijn,
    // en geef alleen de tijden uit TIJDSLOTEN terug die nog vrij zijn.
    //  - Gebruik je Supabase-client uit lib/supabase/server.ts.
    //  - Haal de tijden op van de afspraken op deze datum (from, select en eq).
    //  - Tip: Postgres geeft een tijd terug als "09:30:00"; de app werkt met "09:30".
    void behandeling;
    void datum;
    return [...TIJDSLOTEN];
}

/**
 * Slaat een afspraak op.
 *
 * @throws {TijdNietBeschikbaarError} als het tijdstip inmiddels bezet is.
 * @throws {OnbekendeBehandelingError} als de behandeling niet bestaat.
 */
export async function boekAfspraak(afspraak: NieuweAfspraak): Promise<GeboekteAfspraak> {
    // TODO stap 5 (bonus): sla de afspraak op in Supabase.
    //  - Zoek de behandeling op. Bestaat die niet? Gooi een OnbekendeBehandelingError.
    //  - Voeg een rij toe met insert() en geef id, datum en tijd terug.
    //  - Heeft je tabel een unique-regel op datum en tijd? Dan weigert de database
    //    een tijd die al bezet is met foutcode 23505. Gooi in dat geval een
    //    TijdNietBeschikbaarError. Waarom kan dat gebeuren, terwijl de gebruiker
    //    de tijd uit een lijst met vrije tijden heeft gekozen?
    //  - De Server Action in app/afspraken/maken/[behandeling]/actions.ts vertaalt
    //    deze fouten al naar nette meldingen voor de gebruiker.
    void afspraak;
    throw new Error("Afspraken opslaan is nog niet gebouwd (stap 5).");
}
