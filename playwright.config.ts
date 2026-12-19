import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:5186";

export default defineConfig({
  testDir: "./tests",
  webServer: {
    command: "bun run dev --host 127.0.0.1 --port 5186 --strictPort",
    url: baseURL,
  },
  use: {
    baseURL,
    colorScheme: "light",
    reducedMotion: "reduce",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
});
