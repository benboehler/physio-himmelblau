import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

const mode = process.env.SITE_MODE ?? "contact";
const origin = "https://physio-himmelblau.ch";
const paths = ["/", "/agb/", "/datenschutz/", "/impressum/"];
const indexable = paths.filter((path) => path !== "/" || mode !== "maintenance");

test.beforeEach(async ({ page }) => {
    // Do not send test traffic to the map provider.
    await page.route("https://www.google.com/maps/embed**", (route) =>
        route.fulfill({ contentType: "text/html", body: "<title>Google Maps</title>" }),
    );
});

test("Sitemap and robots match the selected homepage", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(await robots.text()).toContain("Sitemap: " + origin + "/sitemap.xml");
    const sitemap = await request.get("/sitemap.xml");
    const urls = Array.from((await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]);
    expect(urls.sort()).toEqual(indexable.map((path) => origin + path).sort());
});

for (const path of [...paths, "/fehlende-seite/"]) {
    test(`Structure, links and accessibility on ${path}`, async ({ page, request }, testInfo) => {
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        await page.emulateMedia({ reducedMotion: "reduce" });
        const response = await page.goto(path);
        expect(response.status()).toBe(paths.includes(path) ? 200 : 404);
        await expect(page.locator("main")).toHaveCount(1);
        if (path === "/impressum/") {
            await expect(page.locator("address")).toContainText("Martina Kaufmann");
            await expect(page.locator("address")).toContainText("MSc · OMT · dipl. Physiotherapeutin");
        }
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("img:not([alt]), iframe:not([title])")).toHaveCount(0);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S/);
        if (indexable.includes(path)) {
            await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + path);
            await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
                "content",
                origin + "/social-preview.png",
            );
            expect((await request.get("/social-preview.png")).ok()).toBeTruthy();
        } else {
            await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
        }

        const links = await page
            .locator("a[href]")
            .evaluateAll((items) => items.map((a) => a.getAttribute("href")));
        for (const href of new Set(links)) {
            if (!href.startsWith("/") && !href.startsWith("#")) continue;
            const [route, id] = href.split("#");
            if (route) expect((await request.get(route)).status(), href).toBe(200);
            if (id) await expect(page.locator("#" + id)).toHaveCount(1);
        }

        const { violations } = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze();
        const findings = violations.map(({ id, nodes }) => ({
            id,
            targets: nodes.map((node) => node.target),
        }));
        await testInfo.attach("axe", {
            body: JSON.stringify(findings, null, 2),
            contentType: "application/json",
        });
        if (findings.length) console.warn(path, JSON.stringify(findings));
        // Report the existing white-on-blue links and section titles without
        // exempting any other element from the contrast check.
        for (const finding of findings) {
            expect(finding.id).toBe("color-contrast");
            for (const [selector] of finding.targets) {
                expect(
                    await page
                        .locator(selector)
                        .evaluate((el) => el.matches("footer a.flex-none, h2.section-title.text-white")),
                    selector,
                ).toBe(true);
            }
        }
        expect(errors).toEqual([]);
    });
}

test("Homepage content and keyboard shortcuts", async ({ page }) => {
    await page.goto("/");
    if (mode === "maintenance") {
        await expect(page.getByRole("heading", { level: 1 })).toContainText("in Bearbeitung");
        await expect(page.locator("iframe")).toHaveCount(0);
        return;
    }
    const practice = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    await expect(page.locator("address")).toContainText(practice.address.streetAddress);
    await expect(page.locator("address")).toContainText("Martina Kaufmann");
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(2);
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(2);
    await expect(page.locator("iframe")).toHaveAttribute("referrerpolicy", "no-referrer");
    await page.keyboard.press("Tab");
    await expect(page.getByText("Zum Hauptinhalt")).toBeFocused();
    if (mode === "full") {
        await page.keyboard.press("Tab");
        await expect(page.getByText("Direkt zur Terminanfrage")).toBeFocused();
    }
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(page.getByText("rufen Sie mich an")).toBeFocused();
    await expect(page.locator(":focus")).toHaveAttribute("href", "tel:" + practice.telephone);
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveAttribute("href", "mailto:" + practice.email);
    for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
    await expect(page.getByText("Karte überspringen")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("footer")).toBeFocused();
});

for (const [width, height] of [
    [390, 844],
    [844, 390],
    [1440, 900],
]) {
    test(`Layout at ${width} × ${height}`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto(mode === "full" ? "/#kontakt" : "/");
        expect(await page.locator("html").evaluate((el) => el.scrollWidth <= el.clientWidth)).toBeTruthy();
        if (mode === "maintenance") return;
        await expect(page.getByRole("heading", { name: "kontakt", exact: true })).toBeInViewport();
        const map = await page.locator("iframe").boundingBox();
        const text = await page.locator("address").boundingBox();
        if (width < 768) expect(map.y).toBeGreaterThan(text.y + text.height);
        else expect(map.x).toBeGreaterThan(text.x + text.width);
        if (mode === "full") {
            await page.getByRole("link", { name: "angebot", exact: true }).click();
            await expect(page.getByRole("heading", { name: "angebot", exact: true })).toBeInViewport();
            await page.emulateMedia({ reducedMotion: "reduce" });
            await expect
                .poll(() => page.locator("picture img").evaluate((img) => img.currentSrc))
                .toContain("physio-film-still");
        }
    });
}
