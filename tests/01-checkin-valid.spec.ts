import { expect, test } from "@playwright/test";
import { checkIn, openApp } from "./helpers";

test.describe("Check-in dengan QR valid", () => {
  test.beforeEach(async ({ page }) => {
    await openApp(page);
  });

  test("TC-001 QR valid mencatat kehadiran dan memenuhi target respons", async ({ page }) => {
    await checkIn(page, "QR-2026-0001");

    await expect(page.getByTestId("status-message")).toHaveAttribute("data-state", "success");
    await expect(page.getByTestId("status-message")).toContainText("Budi Santoso tercatat");
    await expect(page.getByTestId("attendance-row")).toHaveCount(1);
    await expect(page.getByTestId("attendance-row")).toContainText("Budi Santoso");
    await expect(page.getByTestId("attendance-row")).toContainText("QR-2026-0001");
    await expect(page.getByTestId("present-count")).toHaveText("1");
    await expect(page.getByTestId("queue-count")).toHaveText("1");
    await expect(page.getByTestId("empty-state")).toBeHidden();
    await expect(page.getByTestId("target-state")).toHaveText("Memenuhi target");

    const lastResponse = await page.getByTestId("last-response").textContent();
    const responseMs = Number(lastResponse?.replace(" ms", "").trim());

    expect(Number.isFinite(responseMs)).toBe(true);
    expect(responseMs).toBeGreaterThanOrEqual(0);
    expect(responseMs).toBeLessThan(2000);
  });

  test("TC-002 kode peserta dicocokkan tanpa membedakan huruf besar dan kecil", async ({ page }) => {
    await checkIn(page, "qr-2026-0005");

    await expect(page.getByTestId("attendance-row")).toHaveCount(1);
    await expect(page.getByTestId("attendance-row")).toContainText("Rizky Ramadhan");
    await expect(page.getByTestId("attendance-row")).toContainText("QR-2026-0005");
  });
});
