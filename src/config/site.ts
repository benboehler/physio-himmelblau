export const site = {
    name: "Physio Himmelblau",
    therapistName: "Martina Kaufmann",
    therapistQualifications: "MSc · OMT · dipl. Physiotherapeutin",
    legalName: "Physio Himmelblau Kaufmann",
    phone: "+41 79 407 22 44",
    get phoneHref() {
        return "tel:" + this.phone.replaceAll(" ", "");
    },
    email: "info@physio-himmelblau.ch",
    address: {
        location: "Praxis im Hotel Zurzacherhof",
        street: "Doktor-Martin-Erb Strasse 5",
        postalCode: "5330",
        city: "Bad Zurzach",
    },
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2561.312106849021!2d8.2862671761314!3d47.588125089253474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479068e74e21c2cf%3A0xe6c5bda32db4c736!2sDr.%20Martin%20Erb-Strasse%205%2C%205330%20Bad%20Zurzach!5e1!3m2!1sde!2sch!4v1783671312911!5m2!1sde!2sch",
} as const;
