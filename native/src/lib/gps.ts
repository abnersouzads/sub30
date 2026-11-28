// Corrida com GPS em segundo plano. A tarefa roda mesmo com a tela bloqueada
// (UIBackgroundModes: location). Mesma filtragem do PWA: descarta precisão > 25 m,
// filtro de Kalman na posição e distância pela velocidade Doppler (coords.speed) quando existe.
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import * as Speech from 'expo-speech';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const RUN_TASK = 'sub30-run';
const DRAFT = 'sub30_run';

export type Run = {
  k: string; id: string; name: string; tag: string;
  state: 'run' | 'pause';
  acc: number;          // ms corridos antes do último play
  t0: number;           // início do trecho atual
  dist: number;         // metros
  route: [number, number][];
  splits: number[];     // segundos por km
  splitPts: [number, number][];
  last: { la: number; lo: number; t: number } | null;
  rp: { la: number; lo: number } | null;
  kf: { la: number; lo: number; v: number; t: number } | null;
  gps: number | null;   // precisão do último fix
  fixT: number;
  speeds: { t: number; s: number }[];
};

let R: Run | null = null;
const subs = new Set<() => void>();
export const current = () => R;
export const onChange = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
const emit = () => subs.forEach((f) => f());

export const elapsed = (r: Run) => r.acc + (r.state === 'run' ? Date.now() - r.t0 : 0);

const hav = (a: { la: number; lo: number }, b: { la: number; lo: number }) => {
  const R0 = 6371e3, t = Math.PI / 180, dl = (b.la - a.la) * t, dn = (b.lo - a.lo) * t;
  const x = Math.sin(dl / 2) ** 2 + Math.cos(a.la * t) * Math.cos(b.la * t) * Math.sin(dn / 2) ** 2;
  return 2 * R0 * Math.asin(Math.sqrt(x));
};
function kal(r: Run, la: number, lo: number, accM: number, t: number) {
  const a = Math.max(accM, 3);
  if (!r.kf) { r.kf = { la, lo, v: a * a, t }; return r.kf; }
  const k = r.kf, dt = Math.max(0, (t - k.t) / 1000);
  k.v += dt * 9; k.t = t;
  const K = k.v / (k.v + a * a);
  k.la += K * (la - k.la); k.lo += K * (lo - k.lo); k.v *= 1 - K;
  return k;
}
const spk = (p: number) => { p = Math.round(p); return Math.floor(p / 60) + ' e ' + String(p % 60).padStart(2, '0'); };

function addPoint(r: Run, loc: Location.LocationObject) {
  const c = loc.coords, acc = c.accuracy ?? 99;
  r.gps = acc; r.fixT = Date.now();
  if (r.state !== 'run') return;
  const gap = r.last ? (loc.timestamp - r.last.t) / 1000 : 0;
  if (acc > 25 && !(gap > 12 && acc <= 50)) return;
  const f = kal(r, c.latitude, c.longitude, acc, loc.timestamp), pt = { la: f.la, lo: f.lo, t: loc.timestamp };
  const P = (p: { la: number; lo: number }): [number, number] => [+p.la.toFixed(5), +p.lo.toFixed(5)];
  if (!r.last) { r.last = pt; r.rp = pt; r.route.push(P(pt)); return; }
  const dt = (pt.t - r.last.t) / 1000; if (dt <= 0) return;
  const dPos = hav(r.last, pt);
  const spd = c.speed != null && c.speed >= 0 ? c.speed : null;
  let add = 0;
  if (spd != null && dt <= 8) { add = Math.min(spd, 8) * dt; r.speeds.push({ t: Date.now(), s: spd }); }
  else { if (dPos / dt > 8.5) return; if (dPos < Math.max(2.5, acc * 0.5)) return; add = dPos; }
  r.dist += add; r.last = pt;
  if (r.rp && hav(r.rp, pt) >= 5) { r.rp = pt; r.route.push(P(pt)); }
  const e = elapsed(r) / 1000;
  while (r.dist >= (r.splits.length + 1) * 1000) {
    const sp = e - r.splits.reduce((a, b) => a + b, 0);
    r.splits.push(sp); r.splitPts.push(P(pt));
    Speech.speak(`Quilômetro ${r.splits.length}. Parcial ${spk(sp)}. Ritmo médio ${spk(e / (r.dist / 1000))}.`, { language: 'pt-BR' });
  }
}

/** Ritmo atual (s/km) pela média de velocidade dos últimos 12 s. */
export function curPace(r: Run) {
  const now = Date.now();
  r.speeds = r.speeds.filter((x) => now - x.t <= 12000);
  if (r.speeds.length < 3) return 0;
  const v = r.speeds.reduce((a, x) => a + x.s, 0) / r.speeds.length;
  return v > 0.7 ? 1000 / v : 0;
}

const persist = () => (R ? AsyncStorage.setItem(DRAFT, JSON.stringify(R)) : AsyncStorage.removeItem(DRAFT)).catch(() => {});

TaskManager.defineTask<{ locations: Location.LocationObject[] }>(RUN_TASK, async ({ data, error }) => {
  if (error || !data) return;
  if (!R) { // o JS pode ter sido acordado só pra isso: recupera o rascunho
    try { const raw = await AsyncStorage.getItem(DRAFT); if (raw) R = JSON.parse(raw); } catch {}
    if (!R) return;
  }
  for (const loc of data.locations) addPoint(R, loc);
  await persist();
  emit();
});

export async function restoreDraft() {
  if (R) return R;
  try { const raw = await AsyncStorage.getItem(DRAFT); if (raw) R = JSON.parse(raw); } catch {}
  emit();
  return R;
}

/** Pede permissão "Sempre" (necessária pra tela bloqueada). Devolve o que faltou, se faltou. */
export async function ensurePermissions(): Promise<string | null> {
  const fg = await Location.requestForegroundPermissionsAsync();
  if (fg.status !== 'granted') return 'Localização bloqueada. Libera em Ajustes > Sub 30 > Localização.';
  const bg = await Location.requestBackgroundPermissionsAsync();
  if (bg.status !== 'granted') return 'Sem "Sempre" a corrida pausa com a tela bloqueada. Ajustes > Sub 30 > Localização > Sempre.';
  return null;
}

export async function start(meta: { k: string; id: string; name: string; tag: string }) {
  R = { ...meta, state: 'run', acc: 0, t0: Date.now(), dist: 0, route: [], splits: [], splitPts: [], last: null, rp: null, kf: null, gps: null, fixT: 0, speeds: [] };
  await persist();
  await Location.startLocationUpdatesAsync(RUN_TASK, {
    accuracy: Location.LocationAccuracy.BestForNavigation,
    activityType: Location.LocationActivityType.Fitness,
    distanceInterval: 0,
    timeInterval: 1000,
    pausesUpdatesAutomatically: false,
    showsBackgroundLocationIndicator: true,
    foregroundService: { notificationTitle: 'Sub 30', notificationBody: 'Corrida em andamento', notificationColor: '#ff5a36' },
  });
  Speech.speak('Vai!', { language: 'pt-BR' });
  emit();
}

export function togglePause() {
  if (!R) return;
  if (R.state === 'run') { R.acc += Date.now() - R.t0; R.state = 'pause'; Speech.speak('Pausado', { language: 'pt-BR' }); }
  else { R.t0 = Date.now(); R.last = null; R.kf = null; R.state = 'run'; Speech.speak('Retomando', { language: 'pt-BR' }); }
  persist(); emit();
}

/** Para o GPS e devolve a corrida pronta pra salvar no formato do PWA. */
export async function finish() {
  if (!R) return null;
  if (R.state === 'run') { R.acc += Date.now() - R.t0; R.state = 'pause'; }
  try { if (await Location.hasStartedLocationUpdatesAsync(RUN_TASK)) await Location.stopLocationUpdatesAsync(RUN_TASK); } catch {}
  const r = R; R = null; await persist(); emit();
  Speech.speak('Corrida finalizada.', { language: 'pt-BR' });
  return r;
}

export async function discard() {
  try { if (await Location.hasStartedLocationUpdatesAsync(RUN_TASK)) await Location.stopLocationUpdatesAsync(RUN_TASK); } catch {}
  R = null; await persist(); emit();
}
