import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { core, useStore } from '@/lib/store';
import { Btn, C, Card, T, useTheme } from '@/lib/ui';

export default function Hoje() {
  const S = useStore(), t = useTheme(), k = core.today(), d = new Date();
  const ss: any[] = core.sessions(k);
  const sc = core.ready(S.sleep[k]);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <T k="sub">{core.DOWL[d.getDay()]}, {d.getDate()} de {core.MES[d.getMonth()]}</T>
        <T k="h1" style={{ marginBottom: 14 }}>{d.getHours() < 12 ? 'Bom dia' : d.getHours() < 18 ? 'Boa tarde' : 'Boa noite'}, Abner</T>
        {sc != null && (
          <Card><T k="sub">Prontidão</T><T k="num" color={sc >= 70 ? C.ok : sc >= 50 ? '#e0a100' : C.bad}>{sc}</T></Card>
        )}
        {!ss.length && <Card><T k="h2">Fora do plano</T><T k="sub">O plano vai de 27 nov a 16 jan.</T></Card>}
        {ss.map((s, i) => {
          if (s.t === 'run') {
            const tot = core.totals(s.st), kp = core.keyPace(s.st);
            return (
              <Card key={i} color={C.run}>
                <T color="#fff" k="sub">{s.tag}{s.opt ? ' · opcional' : ''}</T>
                <T color="#fff" k="h2">{s.n}</T>
                <T color="#fff">{core.kmf(tot.km)} km · {Math.round(tot.sec / 60)} min · alvo {core.mmss(kp[0])}/km</T>
                <T color="#ffffffd0" k="sub">{(core.WHY as Record<string, string>)[s.tag] || ''}</T>
                <Btn title="Começar" color="#ffffff33" onPress={() => router.push({ pathname: '/correr', params: { k, id: s.opt ? 'extra' : 'run' } })} />
              </Card>
            );
          }
          if (s.t === 'str') {
            const pl = core.planList(k), done = S.strength[k] && S.strength[k].done;
            return (
              <Card key={i} color={C.str}>
                <T color="#fff" k="sub">Força · fase {core.PH(core.wk(k)).n}</T>
                <T color="#fff" k="h2">{pl.n}</T>
                <T color="#fff">{pl.list.length} exercícios · ~{core.estMin(pl.list, k)} min{done ? ' · feito' : ''}</T>
                <Btn title="Ver exercícios" color="#ffffff33" onPress={() => router.push('/forca')} />
              </Card>
            );
          }
          return (
            <Card key={i}>
              <T k="h2">{s.t === 'mob' ? '20 min de mobilidade' : s.t === 'note' ? s.n + ' fica de fora' : 'Dia livre'}</T>
              <T k="sub">{s.why || (s.t === 'mob' ? 'Quadril, tornozelo e panturrilha.' : 'Recuperação também é treino.')}</T>
            </Card>
          );
        })}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
