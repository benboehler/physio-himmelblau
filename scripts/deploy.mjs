import { spawnSync } from "node:child_process";
import { access, readFile } from "node:fs/promises";
import { join } from "node:path";

const [action] = process.argv.slice(2);
if (!["--dry-run", "--upload"].includes(action)) throw new Error("Bitte --dry-run oder --upload angeben.");

const mode = process.env.SITE_MODE ?? "contact";
const executable = join(process.env["ProgramFiles(x86)"] ?? "C:/Program Files (x86)", "WinSCP", "WinSCP.com");
const config = await readFile("deploy.txt", "utf8");
if (!/^option batch abort\s*$/m.test(config) || !/^lcd "dist"\s*$/m.test(config)) {
    throw new Error("WinSCP muss aus dist hochladen und bei Fehlern abbrechen.");
}
const destination = config.match(/^cd (.+)$/m)?.[1];
if (!destination) throw new Error("Upload-Ziel in deploy.txt fehlt.");
await access(executable);
for (const file of ["index.html", "404.html", "robots.txt", "sitemap.xml", "social-preview.png", "_astro"]) {
    await access(join("dist", file));
}
console.log(`Modus ${mode} · dist/ → ${destination}`);
if (action === "--dry-run") {
    console.log("Lokale Prüfung abgeschlossen. Keine Verbindung zu Hostpoint aufgebaut.");
} else {
    const result = spawnSync(executable, ["/script=deploy.txt", "/log=winscp_log.txt"], {
        stdio: "inherit",
        windowsHide: true,
    });
    if (result.error) throw result.error;
    process.exitCode = result.status ?? 1;
}
