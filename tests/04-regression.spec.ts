import { expect, test } from "@playwright/test";
import { checkIn, openApp } from "./helpers";

test.describe("Regresi dan ketahanan data", () => {
  test.beforeEach(async ({ page }) => {
    await openApp(page);
  });

  test("TC-008 kehadiran dan antrean bertahan setelah halaman dimuat ulang", async ({ page }) => {
    await checkIn(page, "QR-2026-0007");
    await expect(page.getByTestId("attendance-row")).toHaveCount(1);

    await page.reload();
    await expect(page.getByTestId("attendance-row")).toHaveCount(1);
    await expect(page.getByTestId("attendance-row")).toContainText("Fajar Nugroho");
    await expect(page.getByTestId("present-count")).toHaveText("1");
    await expect(page.getByTestId("queue-count")).toHaveText("1");
    await expect(page.getByTestId("sync-button")).toBeEnabled();
  });

  test("TC-009 status tersinkron tetap tersimpan setelah muat ulang", async ({ page }) => {
    await checkIn(page, "QR-2026-0008");
    await page.getByTestId("sync-button").click();
    await expect(page.getByTestId("queue-count")).toHaveText("0", { timeout: 5000 });

    await page.reload();
    await expect(page.getByTestId("attendance-row")).toHaveCount(1);
    await expect(page.getByTestId("attendance-row")).toContainText("Tersinkron");
    await expect(page.getByTestId("queue-count")).toHaveText("0");
  });

  test("TC-010 daftar peserta tidak berubah dan pemindaian ganda tetap ditolak setelah muat ulang", async ({ page }) => {
    await expect(page.getByTestId("registered-count")).toHaveText("50");

    await checkIn(page, "QR-2026-0009");
    await page.reload();
    await expect(page.getByTestId("registered-count")).toHaveText("50");

    await checkIn(page, "QR-2026-0009");
    await expect(page.getByTestId("status-message")).toHaveAttribute("data-state", "warning");
    await expect(page.getByTestId("attendance-row")).toHaveCount(1);
  });

  test("TC-011 tidak ada error console selama alur utama", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await checkIn(page, "QR-2026-0010");
    await page.getByTestId("offline-toggle").check();
    await checkIn(page, "QR-2026-0011");
    await page.getByTestId("offline-toggle").uncheck();
    await page.getByTestId("sync-button").click();
    await expect(page.getByTestId("queue-count")).toHaveText("0", { timeout: 5000 });

    expect(errors).toEqual([]);
  });
});

test.describe("Regresi perbaikan bug", () => {
  test("TC-012 kegagalan penyimpanan lokal memunculkan pesan error, bukan sukses", async ({ page }) => {
    await page.addInitScript(() => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key: string, value: string) {
        if (key.startsWith("qa-checkin-lab.")) {
          throw new DOMException("Kuota penyimpanan penuh.", "QuotaExceededError");
        }
        return original.call(this, key, value);
      };
    });

    await openApp(page);
    await checkIn(page, "QR-2026-0001");

    await expect(page.getByTestId("status-message")).toHaveAttribute("data-state", "error");
    await expect(page.getByTestId("status-message")).toContainText("gagal disimpan ke perangkat");
    await expect(page.getByTestId("status-message")).not.toContainText("Menunggu sinkronisasi ke cloud");
    await expect(page.getByTestId("attendance-row")).toHaveCount(1);

    await page.reload();
    await expect(page.getByTestId("attendance-row")).toHaveCount(0);
  });

  test("TC-013 toggle offline tidak bisa diubah selama sinkronisasi berjalan", async ({ page }) => {
    await openApp(page);
    await checkIn(page, "QR-2026-0002");
    await expect(page.getByTestId("sync-button")).toBeEnabled();

    await page.getByTestId("sync-button").click();
    await expect(page.getByTestId("offline-toggle")).toBeDisabled();
    await expect(page.getByTestId("sync-state")).toContainText("Mengirim 1 catatan ke cloud");

    await expect(page.getByTestId("queue-count")).toHaveText("0", { timeout: 5000 });
    await expect(page.getByTestId("offline-toggle")).toBeEnabled();
    await expect(page.getByTestId("sync-state")).toHaveText("Semua data tersinkron.");
  });
});
