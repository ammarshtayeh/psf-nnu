import type { TrainingApp, VoiceNote } from "./desk";

const seenKey = "psf-desk-seen-v1";

type Seen = {
  email: string;
  training: Record<string, string>;
  voice: Record<string, string>;
};

function voiceMark(note: VoiceNote) {
  return `${note.status}|${note.reply}`;
}

export function unreadCount(email: string, training: TrainingApp[], voice: VoiceNote[]) {
  if (!email) return 0;
  let seen: Seen | null = null;
  try {
    seen = JSON.parse(localStorage.getItem(seenKey) || "null") as Seen | null;
  } catch {
    seen = null;
  }
  const mineTraining = training.filter((item) => item.email === email);
  const mineVoice = voice.filter((item) => item.email === email);
  if (!seen || seen.email !== email) {
    return mineTraining.filter((item) => item.status !== "pending").length
      + mineVoice.filter((item) => item.reply || item.status !== "new").length;
  }
  return mineTraining.filter((item) => item.status !== "pending" && seen?.training[item.id] !== item.status).length
    + mineVoice.filter((item) => (item.reply || item.status !== "new") && seen?.voice[item.id] !== voiceMark(item)).length;
}

export function markDeskSeen(email: string, training: TrainingApp[], voice: VoiceNote[]) {
  const next: Seen = { email, training: {}, voice: {} };
  for (const item of training.filter((row) => row.email === email)) next.training[item.id] = item.status;
  for (const item of voice.filter((row) => row.email === email)) next.voice[item.id] = voiceMark(item);
  localStorage.setItem(seenKey, JSON.stringify(next));
}
