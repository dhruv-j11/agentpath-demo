import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: "http://127.0.0.1:4391" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: { command: "node server.mjs", url: "http://127.0.0.1:4391", reuseExistingServer: !process.env.CI },
});
