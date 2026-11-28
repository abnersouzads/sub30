// Lembretes locais (sem servidor): água, check-in de sono e treino do dia.
// O iOS guarda no máximo 64 agendados; aqui ficam ~22 e são refeitos a cada abertura.
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { core } from './store';

export type Prefs = { agua: boolean; sono: boolean; treino: boolean; treinoHora: string; sonoHora: string };
export const PREFS0: Prefs = { agua: true, sono: true, treino: true, treinoHora: '05:45', sonoHora: '06:15' };
const KEY = 'sub30_notif';
const AGUA = [8, 10, 12, 14, 16, 18, 20];

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
});

export async function getPrefs(): Promise<Prefs> {
  try { const raw = await AsyncStorage.getItem(KEY); if (raw) return { ...PREFS0, ...JSON.parse(raw) }; } catch {}
  return PREFS0;
}
export async function setPrefs(p: Prefs) { await AsyncStorage.setItem(KEY, JSON.stringify(p)); await reschedule(); }

const hhmm = (s: string) => { const [h, m] = s.split(':').map(Number); return { hour: h || 0, minute: m || 0 }; };

function dayText(k: string) {
  const ss = core.sessions(k).filter((s: any) => (s.t === 'run' && !s.opt) || s.t === 'str' || s.t === 'mob');
  if (!ss.length) return null;
  return ss.map((s: any) => (s.t === 'run' ? s.n : s.t === 'str' ? 'Força: ' + s.n : 'Mobilidade 20 min')).join(' + ');
}

/** Apaga e refaz todos os lembretes. Devolve quantos ficaram agendados. */
export async function reschedule(): Promise<number> {
  const perm = await Notifications.requestPermissionsAsync();
  if (!perm.granted) return 0;
  await Notifications.cancelAllScheduledNotificationsAsync();
  const p = await getPrefs();
  const T = Notifications.SchedulableTriggerInputTypes;
  if (p.agua) for (const hour of AGUA)
    await Notifications.scheduleNotificationAsync({ content: { title: 'Água', body: 'Um copo agora. Hidratação também é treino.' }, trigger: { type: T.DAILY, hour, minute: 0 } });
  if (p.sono)
    await Notifications.scheduleNotificationAsync({ content: { title: 'Como foi a noite?', body: 'Check-in de 20 segundos. Ajusta o treino de hoje.' }, trigger: { type: T.DAILY, ...hhmm(p.sonoHora) } });
  if (p.treino) {
    const t = core.today(), { hour, minute } = hhmm(p.treinoHora);
    for (let i = 0; i < 14; i++) {
      const k = core.addD(t, i), txt = dayText(k);
      if (!txt) continue;
      const d = core.parse(k); d.setHours(hour, minute, 0, 0);
      if (d.getTime() <= Date.now()) continue;
      await Notifications.scheduleNotificationAsync({ content: { title: 'Treino de hoje', body: txt }, trigger: { type: T.DATE, date: d } });
    }
  }
  return (await Notifications.getAllScheduledNotificationsAsync()).length;
}
