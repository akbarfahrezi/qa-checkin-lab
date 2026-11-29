import "./styles.css";
import participantsData from "./data/participants.json";

type Participant = {
  id: string;
  name: string;
  organization: string;
  code: string;
  role: string;
  job: string;
};

type Attendance = {
  id: string;
  participantId: string;
  name: string;
  organization: string;
  job: string;
  code: string;
  scannedAt: number;
  responseMs: number;
  synced: boolean;
};

type StatusState = "idle" | "success" | "warning" | "error";
type Theme = "light" | "dark";

const participants = participantsData as Participant[];

const LOCAL_KEY = "qa-checkin-lab.local.v1";
const CLOUD_KEY = "qa-checkin-lab.cloud.v1";
const THEME_KEY = "qa-lab-theme";
const RESPONSE_TARGET_MS = 2000;

function must<T>(value: T | null): T {
  if (value === null) {
    throw new Error("Elemen halaman tidak ditemukan.");
  }
  return value;
}

function readList<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch (error) {
    return [];
  }
}

function writeList<T>(key: string, value: T[]): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

const refs = {
  form: must(document.querySelector<HTMLFormElement>('[data-testid="scan-form"]')),
  input: must(document.querySelector<HTMLInputElement>('[data-testid="qr-input"]')),
  datalist: must(document.querySelector<HTMLDataListElement>("#qr-codes")),
  status: must(document.querySelector<HTMLElement>('[data-testid="status-message"]')),
  lastResponse: must(document.querySelector<HTMLElement>('[data-testid="last-response"]')),
  avgResponse: must(document.querySelector<HTMLElement>('[data-testid="avg-response"]')),
  targetState: must(document.querySelector<HTMLElement>('[data-testid="target-state"]')),
  registered: must(document.querySelector<HTMLElement>('[data-testid="registered-count"]')),
  present: must(document.querySelector<HTMLElement>('[data-testid="present-count"]')),
  queue: must(document.querySelector<HTMLElement>('[data-testid="queue-count"]')),
  syncButton: must(document.querySelector<HTMLButtonElement>('[data-testid="sync-button"]')),
  syncState: must(document.querySelector<HTMLElement>('[data-testid="sync-state"]')),
  offlineToggle: must(document.querySelector<HTMLInputElement>('[data-testid="offline-toggle"]')),
  body: must(document.querySelector<HTMLTableSectionElement>('[data-testid="attendance-body"]')),
  empty: must(document.querySelector<HTMLElement>('[data-testid="empty-state"]')),
  reset: must(document.querySelector<HTMLButtonElement>('[data-testid="reset-button"]')),
  themeButton: must(document.querySelector<HTMLButtonElement>("[data-theme-toggle]")),
  themeLabel: must(document.querySelector<HTMLElement>("[data-theme-label]")),
  themeMeta: document.querySelector<HTMLMetaElement>('meta[name="theme-color"]'),
};

let local: Attendance[] = readList<Attendance>(LOCAL_KEY);
let cloud: Attendance[] = readList<Attendance>(CLOUD_KEY);
let offline = false;

function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}

function setStatus(message: string, state: StatusState): void {
  refs.status.textContent = message;
  refs.status.dataset.state = state;
}

function setTheme(theme: Theme, persist: boolean): void {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  refs.themeButton.setAttribute("aria-pressed", String(isDark));
  refs.themeLabel.textContent = isDark ? "Tema terang" : "Tema gelap";
  refs.themeMeta?.setAttribute("content", isDark ? "#121310" : "#F5F2EA");

  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      /* Preferensi tema tidak tersimpan, tema tetap berlaku untuk sesi ini. */
    }
  }
}

function sortedAttendance(): Attendance[] {
  return [...local].sort((a, b) => b.scannedAt - a.scannedAt);
}

function updateMetrics(latest?: Attendance): void {
  const measured = local.filter((record) => record.responseMs > 0);
  const current = latest ?? sortedAttendance()[0];

  refs.lastResponse.textContent = current ? `${Math.round(current.responseMs)} ms` : "-";

  if (measured.length) {
    const average = measured.reduce((total, record) => total + record.responseMs, 0) / measured.length;
    refs.avgResponse.textContent = `${Math.round(average)} ms`;
  } else {
    refs.avgResponse.textContent = "-";
  }

  if (!current) {
    refs.targetState.textContent = "Belum diuji";
    refs.targetState.dataset.state = "idle";
    return;
  }

  const passes = current.responseMs <= RESPONSE_TARGET_MS;
  refs.targetState.textContent = passes ? "Memenuhi target" : "Melebihi target";
  refs.targetState.dataset.state = passes ? "pass" : "fail";
}

function renderRows(): void {
  refs.body.replaceChildren();

  sortedAttendance().forEach((record) => {
    const row = document.createElement("tr");
    row.dataset.testid = "attendance-row";
    row.dataset.recordId = record.id;
    row.dataset.code = record.code;

    const time = document.createElement("td");
    time.className = "cell--time mono";
    time.textContent = formatTime(record.scannedAt);

    const person = document.createElement("td");
    person.className = "cell--person";
    const name = document.createElement("strong");
    name.textContent = record.name;
    const organization = document.createElement("span");
    organization.className = "cell__org";
    organization.textContent = record.job && record.job !== "Tidak Disebutkan"
      ? `${record.organization} · ${record.job}`
      : record.organization;
    person.append(name, organization);

    const code = document.createElement("td");
    code.className = "cell--code mono";
    code.textContent = record.code;

    const response = document.createElement("td");
    response.className = "cell--response mono";
    response.textContent = record.responseMs > 0 ? `${Math.round(record.responseMs)} ms` : "mengukur";

    const status = document.createElement("td");
    status.className = "cell--status";
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.dataset.state = record.synced ? "synced" : "pending";
    badge.textContent = record.synced ? "Tersinkron" : "Menunggu";
    status.append(badge);

    row.append(time, person, code, response, status);
    refs.body.append(row);
  });

  refs.empty.hidden = local.length > 0;
}

function renderSummary(): void {
  const pending = local.filter((record) => !record.synced).length;

  refs.present.textContent = String(local.length);
  refs.queue.textContent = String(pending);
  refs.registered.textContent = String(participants.length);
  refs.syncButton.disabled = offline || pending === 0;
  refs.syncButton.textContent = "Sinkronkan";

  if (offline) {
    refs.syncState.textContent = pending
      ? `Offline: ${pending} check-in menunggu sinkron.`
      : "Offline: check-in tetap dicatat di perangkat.";
  } else if (pending > 0) {
    refs.syncState.textContent = `${pending} catatan menunggu sinkron.`;
  } else {
    refs.syncState.textContent = "Semua data tersinkron.";
  }

  document.body.classList.toggle("is-offline", offline);
}

function renderAll(): void {
  renderRows();
  renderSummary();
  updateMetrics();
}

function handleCheckIn(event: SubmitEvent): void {
  event.preventDefault();

  const startedAt = performance.now();
  const code = refs.input.value.trim();

  if (!code) {
    setStatus("Kode QR belum diisi. Masukkan kode peserta atau pilih contoh dari daftar.", "error");
    refs.input.focus();
    return;
  }

  const participant = participants.find((item) => item.code.toLowerCase() === code.toLowerCase());

  if (!participant) {
    const shownCode = code.length > 40 ? `${code.slice(0, 40)}...` : code;
    setStatus(`Kode ${shownCode} tidak dikenali. Periksa kembali kode pada kartu peserta.`, "error");
    refs.input.select();
    return;
  }

  const duplicate = local.find((record) => record.participantId === participant.id);

  if (duplicate) {
    setStatus(
      `${participant.name} sudah tercatat pada ${formatTime(duplicate.scannedAt)}. Pemindaian ganda tidak dihitung.`,
      "warning"
    );
    refs.input.select();
    return;
  }

  const record: Attendance = {
    id: typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    participantId: participant.id,
    name: participant.name,
    organization: participant.organization,
    job: participant.job,
    code: participant.code,
    scannedAt: Date.now(),
    responseMs: 0,
    synced: false,
  };

  local.push(record);
  renderAll();

  const elapsed = performance.now() - startedAt;
  record.responseMs = elapsed;
  const savedLocally = writeList(LOCAL_KEY, local);
  updateMetrics(record);

  const row = refs.body.querySelector<HTMLElement>(`[data-record-id="${record.id}"] .cell--response`);
  if (row) {
    row.textContent = `${Math.round(elapsed)} ms`;
  }

  if (!savedLocally) {
    setStatus(
      `${participant.name} tampil di sesi ini, tetapi gagal disimpan ke perangkat. Data bisa hilang setelah halaman dimuat ulang.`,
      "error"
    );
  } else {
    setStatus(
      `${participant.name} tercatat${offline ? " di perangkat (mode offline)" : ""}. Menunggu sinkronisasi ke cloud.`,
      "success"
    );
  }

  refs.input.value = "";
  refs.input.focus();
}

async function syncPending(): Promise<void> {
  if (offline) return;

  const pending = local.filter((record) => !record.synced);
  if (!pending.length) return;

  refs.syncButton.disabled = true;
  refs.syncButton.textContent = "Menyinkronkan...";
  refs.offlineToggle.disabled = true;
  refs.syncState.textContent = `Mengirim ${pending.length} catatan ke cloud...`;

  await new Promise((resolve) => window.setTimeout(resolve, 350 + pending.length * 50));

  pending.forEach((record) => {
    record.synced = true;
    cloud.push({ ...record });
  });

  const savedLocally = writeList(LOCAL_KEY, local);
  const savedInCloud = writeList(CLOUD_KEY, cloud);
  refs.offlineToggle.disabled = false;
  renderAll();

  if (!savedLocally || !savedInCloud) {
    setStatus(
      "Sinkronisasi selesai di memori, tetapi gagal disimpan ke perangkat. Data bisa hilang setelah halaman dimuat ulang.",
      "error"
    );
    return;
  }

  setStatus(`${pending.length} catatan tersinkron ke cloud.`, "success");
}

refs.form.addEventListener("submit", (event) => {
  handleCheckIn(event as SubmitEvent);
});

refs.syncButton.addEventListener("click", () => {
  void syncPending();
});

refs.offlineToggle.addEventListener("change", () => {
  offline = refs.offlineToggle.checked;
  renderAll();
  setStatus(
    offline
      ? "Mode offline aktif. Check-in baru disimpan di perangkat sampai koneksi kembali."
      : "Koneksi tersedia. Catatan yang tertunda bisa disinkronkan.",
    offline ? "warning" : "idle"
  );
});

refs.reset.addEventListener("click", () => {
  const confirmed = window.confirm("Hapus seluruh data kehadiran latihan?");
  if (!confirmed) return;

  try {
    localStorage.removeItem(LOCAL_KEY);
    localStorage.removeItem(CLOUD_KEY);
  } catch (error) {
    /* Penyimpanan tidak tersedia, muat ulang tetap mengosongkan tampilan. */
  }
  window.location.reload();
});

refs.themeButton.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
});

participants.forEach((participant) => {
  const option = document.createElement("option");
  option.value = participant.code;
  option.label = `${participant.name}, ${participant.organization}`;
  refs.datalist.append(option);
});

renderAll();
setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);
