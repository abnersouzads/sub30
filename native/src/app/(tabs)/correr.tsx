import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useKeepAwake } from 'expo-keep-awake';
import * as gps from '@/lib/gps';
import { core, getS, save } from '@/lib/store';
import { Btn, C, Card, T, useTheme } from '@/lib/ui';

function KeepAwake() { useKeepAwake(); return null; }

export default function Correr() {
  const t = useTheme(), p = useLocalSearchParams<{ k?: string; id?: string }>();
  const [, tick] = useState(0);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    const off = gps.onChange(() => tick((x) => x + 1));
    const iv = setInterval(() => tick((x) => x + 1), 1000);
    return () => { off(); clearInterval(iv); };
  }, []);

  const k = p.k || core.today(), id = p.id || 'run';
  const plan: any = core.findRun(k, id);
  const R = gps.current();

  async function go() {
    const e = await gps.ensurePermissions();
    setErr(e);
    if (e && e.startsWith('Localização bloqueada')) return;
    await gps.start({ k, id: plan ? id : 'livre', name: plan ? plan.n : 'Corrida livre', tag: plan ? plan.tag : 'Livre' });
  }

  async function end() {
    const r = await gps.finish();
    if (!r) return;
    const km = r.dist / 1000, sec = Math.round(r.acc / 1000);
    if (km < 0.05) { Alert.alert('Distância muito curta pra salvar'); return; }
    const S = getS(), now = new Date();
    S.runs.push({ id: 'r' + Date.now().toString(36), d: r.k, h: core.pad(now.getHours()) + ':' + core.pad(now.getMinutes()), wid: r.id === 'livre' ? '' : r.k + '|' + r.id, n: r.name, km: Math.round(km * 1000) / 1000, sec, splits: r.splits.map(Math.round), splitPts: r.splitPts, route: r.route.slice(-400), src: 'gps', rpe: 0, nota: '' });
    let msg = 'Corrida salva';
    if (/Teste|Prova/.test(r.tag) && km >= 4.8 && km <= 5.6) {
      const est = Math.round((sec * 5) / km);
      S.settings.cur5k = est; S.settings.hist = [...(S.settings.hist || []), { d: r.k, sec: est }];
      msg = 'Ritmos recalculados: 5K em ' + core.mmss(est);
    }
    save();
    Alert.alert(msg, `${core.kmf(km, 2)} km em ${core.mmss(sec)}`);
  }

  if (!R) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: t.bg, padding: 16 }} edges={['top']}>
        <T k="h1">{plan ? plan.n : 'Corrida livre'}</T>
        <T k="sub" style={{ marginBottom: 12 }}>{plan ? (core.WHY as Record<string, string>)[plan.tag] : 'Aviso por voz a cada km com parcial e ritmo médio.'}</T>
        {plan && plan.st && (
          <Card>
            {plan.st.map((s: any, i: number) => (
              <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 3 }}>
                <T>{s[0]} · {core.valTxt(s[1], s[2])}</T><T k="sub">{core.zTxt(s[3])}</T>
              </View>
            ))}
          </Card>
        )}
        <T k="sub">O GPS continua com a tela bloqueada. Escolhe "Sempre" quando o iPhone perguntar.</T>
        {err && <T k="sub" color={C.bad}>{err}</T>}
        <Btn title="Iniciar corrida" color={C.run} onPress={go} />
      </SafeAreaView>
    );
  }

  const e = gps.elapsed(R) / 1000, km = R.dist / 1000, cp = gps.curPace(R);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.bg, padding: 16 }} edges={['top']}>
      <KeepAwake />
      <T k="sub">{R.name} · GPS ±{R.gps ? Math.round(R.gps) : '?'} m{R.state === 'pause' ? ' · pausado' : ''}</T>
      <T k="num" style={{ fontSize: 72, marginVertical: 8 }}>{core.mmss(e)}</T>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Card style={{ flex: 1 }}><T k="num">{core.kmf(km, 2)}</T><T k="sub">km</T></Card>
        <Card style={{ flex: 1 }}><T k="num">{cp ? core.mmss(cp) : '--:--'}</T><T k="sub">ritmo atual</T></Card>
      </View>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Card style={{ flex: 1 }}><T k="num">{km > 0.05 ? core.mmss(e / km) : '--:--'}</T><T k="sub">ritmo médio</T></Card>
        <Card style={{ flex: 1 }}><T k="num">{R.splits.length ? core.mmss(R.splits[R.splits.length - 1]) : '--:--'}</T><T k="sub">último km</T></Card>
      </View>
      <Btn title={R.state === 'run' ? 'Pausar' : 'Retomar'} ghost onPress={gps.togglePause} />
      <Btn title="Finalizar e salvar" color={C.run} onPress={() => Alert.alert('Finalizar corrida?', '', [{ text: 'Continuar', style: 'cancel' }, { text: 'Descartar', style: 'destructive', onPress: gps.discard }, { text: 'Salvar', onPress: end }])} />
    </SafeAreaView>
  );
}
