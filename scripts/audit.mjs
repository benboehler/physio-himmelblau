import { execFile } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { preview } from "astro";

const mode = process.env.SITE_MODE ?? "contact";
const server = await preview({ server: { host: "127.0.0.1", port: 0 } });
try {
    await mkdir("reports", { recursive: true });
    const report = `reports/lighthouse-${mode}.json`;
    await promisify(execFile)(
        process.execPath,
        [
            fileURLToPath(import.meta.resolve("lighthouse/cli/index.js")),
            `http://127.0.0.1:${server.port}/`,
            "--chrome-flags=--headless",
            "--only-categories=performance,accessibility,best-practices,seo",
            "--output=json",
            "--output-path=" + report,
            "--quiet",
        ],
        { windowsHide: true },
    );
    const { categories, audits } = JSON.parse(await readFile(report, "utf8"));
    for (const { title, score } of Object.values(categories)) console.log(title, Math.round(score * 100));
    for (const id of ["largest-contentful-paint", "cumulative-layout-shift", "total-blocking-time"]) {
        console.log(id, audits[id].displayValue);
    }
    console.log(report);
} finally {
    await server.stop();
}
