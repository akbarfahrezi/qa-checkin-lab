import { expect, test } from "@playwright/test";
import { checkIn, openApp } from "./helpers";

test.describe("Validasi input check-in", () => {
  test.beforeEach(async ({ page }) => {
    await openApp(page);
  });

  test("TC-003 kode kosong ditolak tanpa menambah kehadiran", async ({ page }) => {
    await page.getByTestId("scan-submit").click();

    await expect(page.getByTestId("status-message")).toHaveAttribute("data-state", "error");
    await expect(page.getByTestId("status-message")).toContainText("belum diisi");
    await expect(page.getByTestId("attendance-row")).toHaveCount(0);
    await expect(page.getByTestId("present-count")).toHaveText("0");
  });

  test("TC-004 QR tidak valid ditolak tanpa menambah kehadiran", async ({ page }) => {
    await checkIn(page, "QR-9999-TIDAK-ADA");

    await expect(page.getByTestId("status-message")).toHaveAttribute("data-state", "error");
    await expect(page.getByTestId("status-message")).toContainText("tidak dikenali");
    await expect(page.getByTestId("attendance-row")).toHaveCount(0);
    await expect(page.getByTestId("present-count")).toHaveText("0");
  });

  test("TC-005 pemindaian ganda pada peserta yang sama tidak menambah baris", async ({ page }) => {
    await checkIn(page, "QR-2026-0002");
    await expect(page.getByTestId("attendance-row")).toHaveCount(1);

    await checkIn(page, "QR-2026-0002");

    await expect(page.getByTestId("status-message")).toHaveAttribute("data-state", "warning");
    await expect(page.getByTestId("status-message")).toContainText("sudah tercatat");
    await expect(page.getByTestId("attendance-row")).toHaveCount(1);
    await expect(page.getByTestId("present-count")).toHaveText("1");
  });
});
