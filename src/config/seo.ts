import { site } from "./site";

const { name, therapistName, address } = site;

export const pages = {
    home: {
        path: "/",
        title: `Physiotherapie in ${address.city} | ${name}`,
        description: `${therapistName} empfängt Sie bei ${name} im Hotel Zurzacherhof in ${address.city}. Fragen Sie Ihren Termin telefonisch oder per E-Mail an.`,
    },
    agb: {
        path: "/agb/",
        title: `AGB | ${name}`,
        description: `Nutzungsbedingungen der Website von ${name} in ${address.city} mit Hinweisen zu Terminanfragen, Haftung und Urheberrecht.`,
    },
    datenschutz: {
        path: "/datenschutz/",
        title: `Datenschutzerklärung | ${name}`,
        description: `Wie ${name} Ihre Daten bei der Kontaktaufnahme und beim Besuch der Website bearbeitet. Mit Hinweisen zu Google Maps und Ihren Rechten.`,
    },
    impressum: {
        path: "/impressum/",
        title: `Impressum | ${name}`,
        description: `Adresse, Telefon und E-Mail von ${site.legalName} in ${address.city} sowie Angaben zur Betreiberin der Website.`,
    },
    maintenance: {
        path: null,
        title: `Website in Bearbeitung | ${name}`,
        description: `Die Website von ${name} wird überarbeitet. Bitte schauen Sie später wieder vorbei.`,
    },
    notFound: {
        path: null,
        title: `Seite nicht gefunden | ${name}`,
        description: `Die gewünschte Seite ist nicht verfügbar. Hier geht es zurück zur Startseite von ${name}.`,
    },
} as const;

export type Page = keyof typeof pages;
