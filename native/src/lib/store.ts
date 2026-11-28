// Estado do app (mesmo formato do PWA) salvo no aparelho e espelhado no Supabase.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { createCore } from '../../../src/core.js';
import * as sync from './sync';

export type State = any;
let S: State = null;
export const core = createCore(() => S);
S = core.DEF();

const KEY = 'sub30';
let version = 0;
const listeners = new Set<() => void>();
const emit = () => { version++; listeners.forEach((l) => l()); };
export const getS = () => S;

export function useStore(): State {
  useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => version);
  return S;
}

let pushT: ReturnType<typeof setTimeout> | null = null;
export type Cloud = 'aparelho' | 'nuvem' | 'erro';
export let cloud: Cloud = 'aparelho';

/** Grava a mudança: aparelho na hora, nuvem 1,2 s depois. */
export function save() {
  S.t = Date.now();
  AsyncStorage.setItem(KEY, JSON.stringify(S)).catch(() => {});
  emit();
  if (pushT) clearTimeout(pushT);
  pushT = setTimeout(flush, 1200);
}

async function flush() {
  if (!sync.isOn()) return;
  try { await sync.push(S); cloud = 'nuvem'; } catch { cloud = 'erro'; }
  emit();
}

/** Carrega do aparelho e depois concilia com a nuvem: vence o maior S.t (mesma regra do PWA). */
export async function load() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) S = core.migrate(JSON.parse(raw));
  } catch {}
  emit();
  await sync.init();
  await pull();
}

export async function pull() {
  if (!sync.isOn()) { cloud = 'aparelho'; emit(); return; }
  try {
    const d = await sync.pull();
    if (d && (d.t || 0) > (S.t || 0)) {
      S = core.migrate(d);
      await AsyncStorage.setItem(KEY, JSON.stringify(S));
    } else if (S.t && (!d || (d.t || 0) < S.t)) {
      await sync.push(S);
    }
    cloud = 'nuvem';
  } catch { cloud = 'erro'; }
  emit();
}
