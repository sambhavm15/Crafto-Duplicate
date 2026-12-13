import type { Page } from "@playwright/test";
import path from "node:path";

export const PHOTO = path.join(__dirname, "fixtures", "face.png");

/** Finish onboarding with a name and photo. */
export async function onboard(page: Page, name = "Asha Verma") {
  await page.goto("/app");
  await page.getByRole("heading", { name: "Choose your languages" }).waitFor();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.setInputFiles("[data-testid=photo-input] >> nth=0", PHOTO);
  await page.getByPlaceholder("e.g. Priya Sharma").fill(name);
  await page.getByRole("button", { name: "Start sharing" }).click();
  await page.getByRole("heading", { name: new RegExp(name.split(" ")[0]) }).waitFor();
}
