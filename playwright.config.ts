import { defineConfig } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  timeout: 60_000,
  expect: { timeout: 20_000 },
  reporter: "line",
  use: { baseURL, channel: process.env.CI ? undefined : "chrome" },
});
