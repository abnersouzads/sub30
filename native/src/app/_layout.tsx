import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppState } from 'react-native';
import { load, pull } from '@/lib/store';
import { reschedule } from '@/lib/notify';
import { restoreDraft } from '@/lib/gps';

export default function Root() {
  useEffect(() => {
    load().then(() => reschedule().catch(() => {}));
    restoreDraft();
    // voltou pro app: puxa o que o PWA gravou na nuvem
    const sub = AppState.addEventListener('change', (st) => { if (st === 'active') pull(); });
    return () => sub.remove();
  }, []);
  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
