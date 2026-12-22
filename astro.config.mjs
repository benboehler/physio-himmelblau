// @ts-check
import { fileURLToPath } from "node:url";
import { defineConfig, sharpImageService } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Only bundle the selected homepage and its styles and images.
const homepages = new Map([
    ["contact", "./src/components/layout/ContactHome.astro"],
    ["full", "./src/components/layout/Home.astro"],
    ["maintenance", "./src/components/maintenance/Maintenance.astro"],
]);
const homepage = homepages.get(process.env.SITE_MODE ?? "contact");
if (!homepage) throw new Error("SITE_MODE muss contact, full oder maintenance sein.");

export default defineConfig({
    site: "https://physio-himmelblau.ch",
    image: {
        service: sharpImageService({ webp: { lossless: true } }),
    },
    vite: {
        resolve: {
            alias: { "@homepage.astro": fileURLToPath(new URL(homepage, import.meta.url)) },
        },
        plugins: [tailwindcss()],
    },
});
