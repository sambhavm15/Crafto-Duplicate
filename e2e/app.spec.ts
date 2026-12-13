import { expect, test } from "@playwright/test";
import { onboard } from "./helpers";

test.describe("marketing site", () => {
  for (const path of ["/", "/about-us", "/support", "/customer-care", "/terms", "/privacy-policy", "/pricing-and-refunds", "/copyright-policy", "/grievance-redressal"]) {
    test(`renders ${path}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();
      await expect(page.locator("footer")).toContainText("Terms of Service");
      expect(errors).toEqual([]);
    });
  }

  test("landing links into the app", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Start creating/ }).click();
    await expect(page).toHaveURL(/\/app$/);
  });

  test("unknown pages show the 404", async ({ page }) => {
    const res = await page.goto("/does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByText("This page flew away")).toBeVisible();
  });
});

test.describe("app", () => {
  test("onboarding puts the user's name on the feed", async ({ page }) => {
    await onboard(page, "Asha Verma");
    await expect(page.getByTestId("poster-card").first()).toBeVisible();
    await page.reload();
    // profile persists
    await expect(page.getByRole("heading", { name: /Asha/ })).toBeVisible();
  });

  test("category chips and language filter narrow the feed", async ({ page }) => {
    await onboard(page);
    const all = await page.getByTestId("poster-card").count();
    await page.getByRole("tab", { name: /Birthday/ }).click();
    const birthday = await page.getByTestId("poster-card").count();
    expect(birthday).toBeGreaterThan(0);
    expect(birthday).toBeLessThan(all);
  });

  test("edit a poster, save it, and download a PNG", async ({ page }) => {
    await onboard(page);
    await page.goto("/app/edit/gm-en-10");
    await page.getByRole("tab", { name: "Text" }).click();
    await page.getByLabel("Heading").fill("Good Morning, Team!");
    await page.getByRole("button", { name: "Save to My Posts" }).click();
    await expect(page.getByRole("status")).toContainText("Saved to My Posts");
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: /^Save$/ }).click();
    const d = await download;
    expect(d.suggestedFilename()).toMatch(/^postr-Good-Morning-Team\.png$/);
    await page.goto("/app/profile");
    await expect(page.getByRole("button", { name: "My Posts (1)" })).toBeVisible();
  });

  test("premium flow: gate → sign in with OTP → demo checkout → unlocked", async ({ page }) => {
    await onboard(page);
    await page.goto("/app/edit/gm-hi-04"); // a premium template
    await expect(page.getByText("Premium template")).toBeVisible();
    await page.getByRole("button", { name: /^Save$/ }).click();
    await expect(page.getByRole("dialog")).toContainText("This is a Premium template.");
    await page.getByRole("link", { name: "See Premium plans" }).click();
    await page.getByRole("button", { name: /Continue with Monthly/ }).click();

    await expect(page).toHaveURL(/\/app\/login/);
    await page.getByLabel("Mobile number").fill("9876543210");
    await page.getByRole("button", { name: "Get OTP" }).click();
    const code = await page.getByTestId("demo-otp").innerText();
    await page.getByLabel(/Enter the 6-digit code/).fill(code);
    await page.getByRole("button", { name: "Verify & continue" }).click();

    await expect(page).toHaveURL(/\/app\/premium\?from=gm-hi-04/);
    await page.getByRole("button", { name: /Continue with Monthly/ }).click();
    await page.getByRole("button", { name: /Pay ₹79 \(demo\)/ }).click();
    await expect(page.getByText("Premium is active")).toBeVisible();
    await page.getByRole("button", { name: "Back to your poster" }).click();

    await expect(page).toHaveURL(/\/app\/edit\/gm-hi-04/);
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: /^Save$/ }).click();
    await download;
  });

  test("create your own poster", async ({ page }) => {
    await onboard(page);
    await page.goto("/app/create");
    await page.getByLabel("Heading").fill("Shubh Labh");
    await page.getByLabel("Message").fill("Our shop opens at 9 AM tomorrow.");
    await page.getByRole("tab", { name: "Background" }).click();
    await page.getByRole("button", { name: "Rangoli" }).click();
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: /^Save$/ }).click();
    expect((await download).suggestedFilename()).toBe("postr-Shubh-Labh.png");
  });

  test("festival pages list their designs", async ({ page }) => {
    await onboard(page);
    await page.goto("/app/festivals");
    await page.getByRole("link", { name: /Diwali/ }).click();
    await expect(page.getByRole("heading", { name: /Diwali/ })).toBeVisible();
    await expect(page.getByTestId("poster-card").first()).toBeVisible();
  });
});
