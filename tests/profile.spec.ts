import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("desktop profile shows the logo, role and technical skills", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Aman Singh" })).toBeVisible();
  await expect(page.getByText("Software Engineer")).toBeVisible();
  const skills = page.getByRole("list", { name: "Technical skills" });
  await expect(skills.getByRole("listitem")).toHaveText(["Go", "React", "PostgreSQL", "AWS"]);
  await expect(page.locator(".wordmark img")).toHaveJSProperty("complete", true);
  await expect(page.locator(".wordmark img")).not.toHaveJSProperty("naturalWidth", 0);
  await expect(page.getByRole("group")).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("wordmark preserves wide and square logo proportions", async ({ page }) => {
  for (const asset of ["avefold-wordmark.png", "actrun-logo.png"]) {
    const logo = page.locator(".wordmark img");
    await logo.evaluate((img: HTMLImageElement, file) => new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error(`Could not load ${file}`));
      img.src = `/src/assets/${file}`;
    }), asset);
    const ratioError = await logo.evaluate((img: HTMLImageElement) =>
      Math.abs(img.offsetWidth / img.offsetHeight - img.naturalWidth / img.naturalHeight));
    expect(ratioError).toBeLessThan(0.05);
  }
});

test("theme choice survives a reload and can be reversed", async ({ page }) => {
  const root = page.locator("html");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(root).toHaveClass(/dark/);
  await page.reload();
  await expect(root).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(root).not.toHaveClass(/dark/);
});

test("keyboard flips keep focus on the badge with reduced motion", async ({ page }) => {
  const card = page.getByRole("group");
  await expect(page.getByText("Drag to swing")).toHaveCount(0);
  await page.getByRole("button", { name: "Flip card" }).press("Enter");
  await expect(card).toBeFocused();
  await expect(page.getByRole("heading", { level: 2 })).toBeVisible();
  await page.keyboard.press("Space");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link").first()).toBeFocused();
});

test("contact links and clipboard success and denial", async ({ page }) => {
  await page.getByRole("button", { name: "Flip card" }).click();
  const email = page.locator('a[href^="mailto:"]');
  const address = await email.innerText();
  await expect(email).toHaveAttribute("href", "mailto:" + address);
  await expect(page.getByRole("link", { name: "Portfolio" })).toHaveAttribute("href", "https://singhaman.me/");
  await expect(page.getByRole("link", { name: "Resume" })).toHaveAttribute("href", "https://singhaman.me/resume");

  // Simulate browser permissions without changing the system clipboard.
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(text: string) {
          if (sessionStorage.getItem("copied")) throw new DOMException("Denied", "NotAllowedError");
          sessionStorage.setItem("copied", text);
        },
      },
    });
  });
  await page.getByRole("button", { name: "Copy email" }).click();
  await page.getByRole("button", { name: "Copied email" }).click();
  expect(await page.evaluate(() => sessionStorage.getItem("copied"))).toBe(address);
  await expect(page.getByRole("button", { name: "Could not copy" })).toBeVisible();
  await expect(email).toBeVisible();
});

test.describe("mobile", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true });

  test("both faces fit and respond to taps", async ({ page }) => {
    const card = page.getByRole("group");
    for (const level of [1, 2]) {
      await expect(page.getByRole("heading", { level })).toBeVisible();
      await expect(card).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await card.tap({ position: { x: 30, y: 50 } });
    }
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test.describe("swing", () => {
  test.use({ reducedMotion: "no-preference" });

  test("drag moves the badge, flips it and releases it back to center", async ({ page }) => {
    const card = page.getByRole("group");
    const center = () => card.evaluate(el => {
      const rect = el.getBoundingClientRect();
      return rect.left + rect.width / 2;
    });
    const home = await page.evaluate(() => innerWidth / 2);
    await card.hover();
    await page.mouse.down();
    await page.mouse.move(home + 160, 400, { steps: 10 });
    await expect.poll(center).toBeGreaterThan(home + 40);
    await page.mouse.up();
    await expect(page.getByRole("heading", { level: 2 })).toBeVisible();
    // A single sample could catch the badge crossing center mid-swing.
    let centeredSince = Date.now();
    await expect.poll(async () => {
      if (Math.abs(await center() - home) >= 5) centeredSince = Date.now();
      return Date.now() - centeredSince;
    }, { timeout: 20000, intervals: [100] }).toBeGreaterThan(400);
    await page.getByRole("button", { name: "Show profile" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
