import { preview } from "astro";

export default async function startPreview(config) {
    const url = new URL(config.projects[0].use.baseURL);
    const server = await preview({
        server: { host: url.hostname, port: Number(url.port) },
        vite: { preview: { strictPort: true } },
    });
    return () => server.stop();
}
