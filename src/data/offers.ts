import angebot1 from "../assets/angebot1.jpg";
import angebot2 from "../assets/angebot2.jpg";
import angebot3 from "../assets/angebot3.jpg";

const knee = { image: angebot1, alt: "Hände einer Therapeutin am Knie einer Patientin" };
const back = { image: angebot2, alt: "Therapeutin untersucht den oberen Rücken einer sitzenden Patientin" };
const shoulder = { image: angebot3, alt: "Therapeutin bewegt die Schulter einer Patientin in Seitenlage" };

export const offers = [
    { title: "Angebot 1", ...knee },
    { title: "Angebot 2", ...back },
    { title: "Angebot 3", ...shoulder },
    { title: "Angebot 4", ...knee },
    { title: "Angebot 5", ...back },
    { title: "Angebot 6", ...shoulder },
    { title: "Angebot 7", ...knee },
    { title: "Angebot 8", ...back },
    { title: "Angebot 9", ...shoulder },
];
