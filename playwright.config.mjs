import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";

const baseURL = "http://127.0.0.1:4397";
const chrome = existsSync("C:/Program Files/Google/Chrome/Application/chrome.exe");

export default defineConfig({
    testDir: "tests",
    use: { baseURL, channel: chrome ? "chrome" : undefined, trace: "retain-on-failure" },
    globalSetup: "./scripts/test-server.mjs",
    reporter: [["list"], ["html", { open: "never" }]],
});
