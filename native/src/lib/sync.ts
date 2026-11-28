// Sync com o Supabase: mesma tabela (sub30_state) e mesmo código do PWA,
// então web e nativo leem e gravam a mesma linha durante a transição.
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

export type SyncCfg = { url: string; key: string; code: string };
const KEY = 'sub30_sync';
let cfg: SyncCfg | null = null;
let client: SupabaseClient | null = null;

export const getCfg = () => cfg;
export const isOn = () => !!(cfg && cfg.url && cfg.key && cfg.code && client);

function connect() {
  client = cfg && cfg.url && cfg.key && cfg.code
    ? createClient(cfg.url, cfg.key, {
        auth: { persistSession: false, autoRefreshToken: false },
        global: { headers: { 'x-sync-key': cfg.code } },
      })
    : null;
}

export async function init() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) cfg = JSON.parse(raw);
  } catch {}
  if (!cfg) {
    const url = process.env.EXPO_PUBLIC_SUPABASE_URL, key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
    if (url && key) cfg = { url, key, code: '' };
  }
  connect();
}

export async function setCfg(next: SyncCfg | null) {
  cfg = next;
  if (next) await AsyncStorage.setItem(KEY, JSON.stringify(next));
  else await AsyncStorage.removeItem(KEY);
  connect();
}

export async function pull(): Promise<any | null> {
  if (!client || !cfg) return null;
  const { data, error } = await client.from('sub30_state').select('data').eq('id', cfg.code).maybeSingle();
  if (error) throw error;
  return data ? data.data : null;
}

export async function push(state: any) {
  if (!client || !cfg) return;
  const { error } = await client
    .from('sub30_state')
    .upsert({ id: cfg.code, data: state, updated_at: new Date().toISOString() }, { onConflict: 'id' });
  if (error) throw error;
}
