export const backupKeys = [
  "psf-site-v2",
  "psf-pharmacy-directory-v1",
  "psf-pharmacy-intake-v1",
  "psf-showcase-v1",
  "psf-ops-v1",
  "psf-desk-v1",
  "psf-cv-v1",
  "psf-ats-v1",
  "psf-campus-v1",
  "psf-desk-seen-v1",
  "psf-member-email",
  "psf-conf-id",
  "psf-lang",
  "psf-theme",
] as const;

export type BackupFile = {
  kind: "psf-nnu-backup";
  version: 1;
  savedAt: string;
  data: Record<string, string>;
};

export function collectBackup(): BackupFile {
  const data: Record<string, string> = {};
  for (const key of backupKeys) {
    const value = localStorage.getItem(key);
    if (value != null) data[key] = value;
  }
  return { kind: "psf-nnu-backup", version: 1, savedAt: new Date().toISOString(), data };
}

export function readBackup(raw: string): BackupFile | null {
  try {
    const parsed = JSON.parse(raw) as Partial<BackupFile>;
    if (parsed.kind !== "psf-nnu-backup" || parsed.version !== 1 || !parsed.data || typeof parsed.data !== "object") return null;
    const data: Record<string, string> = {};
    for (const key of backupKeys) {
      const value = parsed.data[key];
      if (typeof value === "string") data[key] = value;
    }
    return { kind: "psf-nnu-backup", version: 1, savedAt: typeof parsed.savedAt === "string" ? parsed.savedAt : "", data };
  } catch {
    return null;
  }
}

export function applyBackup(file: BackupFile) {
  for (const key of backupKeys) localStorage.removeItem(key);
  for (const [key, value] of Object.entries(file.data)) localStorage.setItem(key, value);
}
