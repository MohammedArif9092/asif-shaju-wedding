export type AttendanceChoice = 'accept' | 'decline';

export interface RsvpSubmission {
  id: string;
  guestName: string;
  guestsCount: number;
  attendance: AttendanceChoice;
  message: string;
  submittedAt: string;
}

export type RsvpBackendMode = 'supabase' | 'firebase' | 'local-demo';

export interface RsvpResult {
  ok: boolean;
  mode: RsvpBackendMode;
  record?: RsvpSubmission;
  error?: string;
}

const LOCAL_STORAGE_KEY = 'nikah_walima_asif_shaju_rsvp_v1';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const FIREBASE_DB_URL = import.meta.env.VITE_FIREBASE_DATABASE_URL as string | undefined;

export function getRsvpBackendMode(): RsvpBackendMode {
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    return 'supabase';
  }
  if (FIREBASE_DB_URL) {
    return 'firebase';
  }
  return 'local-demo';
}

export function getSavedLocalRsvp(): RsvpSubmission | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as RsvpSubmission;
  } catch {
    return null;
  }
}

export async function submitWeddingRsvp(input: {
  guestName: string;
  guestsCount: number;
  attendance: AttendanceChoice;
  message: string;
}): Promise<RsvpResult> {
  const mode = getRsvpBackendMode();
  const record: RsvpSubmission = {
    id: typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `rsvp-${Date.now()}`,
    guestName: input.guestName.trim(),
    guestsCount: input.attendance === 'decline' ? 0 : Math.max(1, Math.min(15, input.guestsCount)),
    attendance: input.attendance,
    message: input.message.trim(),
    submittedAt: new Date().toISOString(),
  };

  try {
    if (mode === 'supabase' && SUPABASE_URL && SUPABASE_ANON_KEY) {
      const res = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/wedding_rsvps`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          guest_name: record.guestName,
          guests_count: record.guestsCount,
          attendance: record.attendance,
          message: record.message,
          submitted_at: record.submittedAt,
        }),
      });

      if (!res.ok) {
        throw new Error(`Supabase responded with status ${res.status}`);
      }

      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(record));
      return { ok: true, mode: 'supabase', record };
    }

    if (mode === 'firebase' && FIREBASE_DB_URL) {
      const res = await fetch(`${FIREBASE_DB_URL.replace(/\/$/, '')}/wedding_rsvps.json`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });

      if (!res.ok) {
        throw new Error(`Firebase responded with status ${res.status}`);
      }

      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(record));
      return { ok: true, mode: 'firebase', record };
    }

    // Local / Demo mode when no cloud database env variables are configured yet
    await new Promise((resolve) => setTimeout(resolve, 450));
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(record));
    return { ok: true, mode: 'local-demo', record };
  } catch (err) {
    return {
      ok: false,
      mode,
      error: err instanceof Error ? err.message : 'Unable to process RSVP right now. Please try again.',
    };
  }
}

export function clearSavedLocalRsvp(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

