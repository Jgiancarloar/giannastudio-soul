import type { EventIconKey } from "./eventIcons";

export type ItineraryItem = {
    id: string;
    time: string;
    title: string;
    description: string;
};

export type EventsItem = {
    id: string;
    title: string;
    icon: EventIconKey;
    time: string;
    address: string;
    mapUrl: string;
};

function getFutureISO(days = 30, time = "15:30") {
    const [h, m] = time.split(":").map(Number);
    const d = new Date();
    d.setDate(d.getDate() + days);
    d.setHours(h, m, 0, 0);

    return d.toISOString();
}

export const eventData = {

    couple: {
        bride: {
            lastName: "López Fernández",
            name: "Adriana",
        },
        groom: {
            lastName: "Rivas Calderón",
            name: "Rodrigo",
        },
    },

    parents: {
        bride: {
            father: "Carlos López",
            mother: "Patricia Fernández",
        },
        groom: {
            father: "Jorge Rivas",
            mother: "Elena Calderón",
        },
    },

    date: {
        isoDemo: getFutureISO(30, "15:30"),
        iso: "2026-01-24T15:30:00-05:00",
        timezone: "America/Lima",
    },

    itinerary: [
        {
            id: "ceremony",
            time: "15:30",
            title: "Ceremonia",
            description: "Unimos nuestras vidas en una ceremonia llena de amor y significado."
        },
        {
            id: "arrival",
            time: "20:00",
            title: "Recepción",
            description: "Les esperamos para dar inicio a la celebración junto a familiares y amigos."
        },
        {
            id: "toast",
            time: "21:30",
            title: "Brindis",
            description: "Alzamos las copas para celebrar el amor, la unión y los nuevos comienzos."
        },
        {
            id: "dinner",
            time: "22:30",
            title: "Cena",
            description: "Compartimos una cena especial preparada para disfrutar juntos."
        },
        {
            id: "party",
            time: "00:00",
            title: "Fiesta",
            description: "La pista se abre para bailar, reír y celebrar hasta el final."
        },
    ] satisfies ItineraryItem[],

    events: [
        {
            id: "ceremony",
            title: "Parroquia Nuestra Señora del Pilar",
            icon: "church",
            time: "15:30",
            address: "Av. Víctor Andrés Belaunde 160, San Isidro 15073, Lima, Perú",
            mapUrl: "https://maps.app.goo.gl/KLc1YBcFkMWVnMdA7",
        },
        {
            id: "party",
            title: "The Westin Lima Hotel & Convention Center",
            icon: "cheers",
            time: "20:00",
            address: "Av. Las Begonias 450, San Isidro, Lima, Perú",
            mapUrl: "https://maps.app.goo.gl/ew6nApbdcWG6Px3n9",
        },
    ] satisfies EventsItem[],

};