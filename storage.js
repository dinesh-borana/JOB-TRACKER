import { createClient } from '@supabase/supabase-js';

// ---- Configuration ----
// Reads from Vite environment variables. If both are present, Supabase is enabled.
// Otherwise, the app falls back to localStorage-only mode silently.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const USER_ID = import.meta.env.VITE_USER_ID || 'default-user';

const STORAGE_KEY = 'ai-roadmap-state-v1';
const LAST_SYNC_KEY = 'ai-roadmap-last-sync-v1';

// Flag — true if Supabase is configured.
export const isCloudEnabled = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

// Lazy Supabase client. Only created if config is present.
let supabase = null;
if (isCloudEnabled) {
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// ---- Local storage helpers ----
const localLoad = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

const localSave = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
  } catch (e) {
    console.error('localStorage save failed:', e);
  }
};

// ---- Supabase helpers ----
// Table schema (set up once in Supabase SQL editor):
//
//   create table roadmap_state (
//     user_id text primary key,
//     state jsonb not null,
//     updated_at timestamptz not null default now()
//   );
//
//   alter table roadmap_state enable row level security;
//   create policy "anyone can read/write own row"
//     on roadmap_state for all
//     using (true)
//     with check (true);
//
// (For a personal app with one user_id you set yourself, this is fine.
//  For a real multi-user app you'd want auth and proper RLS rules.)

const cloudLoad = async () => {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('roadmap_state')
      .select('state, updated_at')
      .eq('user_id', USER_ID)
      .maybeSingle();
    if (error) {
      console.warn('Cloud load failed:', error.message);
      return null;
    }
    return data ? { state: data.state, updatedAt: data.updated_at } : null;
  } catch (e) {
    console.warn('Cloud load exception:', e);
    return null;
  }
};

const cloudSave = async (state) => {
  if (!supabase) return false;
  try {
    const { error } = await supabase
      .from('roadmap_state')
      .upsert(
        {
          user_id: USER_ID,
          state,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      );
    if (error) {
      console.warn('Cloud save failed:', error.message);
      return false;
    }
    return true;
  } catch (e) {
    console.warn('Cloud save exception:', e);
    return false;
  }
};

// ---- Public API ----

/**
 * Initial load: checks both stores, returns the freshest state.
 * Strategy: localStorage is the instant baseline; cloud is checked async
 *          so the UI never blocks on the network.
 *
 * Returns the local state immediately. If cloud has newer data, calls
 * `onCloudUpdate(newerState)` once it arrives.
 */
export const initialLoad = (onCloudUpdate) => {
  const local = localLoad();

  // Async cloud reconciliation in the background.
  if (isCloudEnabled) {
    cloudLoad().then((cloud) => {
      if (!cloud) {
        // Cloud has no record yet — push local up if we have anything.
        if (local) cloudSave(local);
        return;
      }

      const localUpdated = local?.updatedAt ? new Date(local.updatedAt).getTime() : 0;
      const cloudUpdated = new Date(cloud.updatedAt).getTime();

      if (cloudUpdated > localUpdated) {
        // Cloud is newer — adopt it locally and notify the UI.
        localSave(cloud.state);
        onCloudUpdate?.(cloud.state);
      } else if (localUpdated > cloudUpdated && local) {
        // Local is newer — push to cloud.
        cloudSave(local);
      }
    }).catch((e) => console.warn('Cloud reconcile failed:', e));
  }

  return local;
};

/**
 * Save: writes locally (instant) and to cloud (async, fire-and-forget).
 * The local write is what the UI sees; cloud sync happens in the background.
 */
export const saveState = (state) => {
  const stamped = { ...state, updatedAt: new Date().toISOString() };
  localSave(stamped);
  if (isCloudEnabled) {
    // Don't await — UI shouldn't wait for the network.
    cloudSave(stamped);
  }
  return stamped;
};
