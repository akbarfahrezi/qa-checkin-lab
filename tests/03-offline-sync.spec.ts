import { expect, test } from "@playwright/test";
import { checkIn, openApp } from "./helpers";

test.describe("Mode offline dan sinkronisasi", () => {
  test.beforeEach(async ({ page }) => {
    await openApp(page);
  });

  test("TC-006 check-in saat offline masuk antrean lalu tersinkron setelah online", async ({ page }) => {
    await page.getByTestId("offline-toggle").check();
    await expect(page.getByTestId("sync-state")).toContainText("Offline");

    await checkIn(page, "QR-2026-0003");
    await checkIn(page, "QR-2026-0004");

    await expect(page.getByTestId("attendance-row")).toHaveCount(2);
    await expect(page.getByTestId("queue-count")).toHaveText("2");
    await expect(page.getByTestId("sync-button")).toBeDisabled();
    await expect(page.getByTestId("attendance-row").filter({ hasText: "Menunggu" })).toHaveCount(2);

    await page.getByTestId("offline-toggle").uncheck();
    await expect(page.getByTestId("sync-button")).toBeEnabled();
    await page.getByTestId("sync-button").click();

    await expect(page.getByTestId("queue-count")).toHaveText("0", { timeout: 5000 });
    await expect(page.getByTestId("sync-state")).toHaveText("Semua data tersinkron.");
    await expect(page.getByTestId("attendance-row").filter({ hasText: "Tersinkron" })).toHaveCount(2);
    await expect(page.getByTestId("status-message")).toContainText("2 catatan tersinkron");
  });

  test("TC-007 tombol sinkronkan tidak aktif saat tidak ada antrean", async ({ page }) => {
    await expect(page.getByTestId("sync-button")).toBeDisabled();
    await expect(page.getByTestId("sync-state")).toHaveText("Semua data tersinkron.");

    await checkIn(page, "QR-2026-0006");
    await expect(page.getByTestId("sync-button")).toBeEnabled();
    await expect(page.getByTestId("sync-state")).toContainText("1 catatan menunggu sinkron");
  });
});
