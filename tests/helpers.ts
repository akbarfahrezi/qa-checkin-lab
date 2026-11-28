import { expect, type Page } from "@playwright/test";

export async function openApp(page: Page): Promise<void> {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Check-in peserta" })).toBeVisible();
}

export async function checkIn(page: Page, code: string): Promise<void> {
  await page.getByTestId("qr-input").fill(code);
  await page.getByTestId("scan-submit").click();
}
