// Força no nativo: divisão e máquinas lidas do mesmo estado do PWA.
// O registro série a série ainda fica no PWA até o player nativo ser portado.
import { Linking, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { core, useStore } from '@/lib/store';
import { C, Card, T, useTheme } from '@/lib/ui';

const ORDER = [1, 2, 3, 4, 5, 6, 0];

export default function Forca() {
  const S = useStore(), t = useTheme(), w = Math.min(Math.max(core.wk(core.today()), 1), 8);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <T k="sub">Fase {core.PH(w).n} · {core.PH(w).rpe.toLowerCase()}</T>
        <T k="h1" style={{ marginBottom: 12 }}>Força</T>
        {ORDER.filter((d) => S.split[d]).map((d) => {
          const day = S.split[d];
          return (
            <Card key={d}>
              <T k="sub">{core.DOWL[d]}{core.isLegDay(day) ? ' · perna' : ''}</T>
              <T k="h2">{day.n}</T>
              {day.ex.map((id: string) => {
                const x = core.exd(id), m = core.maq(x.m), pr = core.presc(id, w);
                return (
                  <Pressable key={id} onPress={() => m && m.v ? Linking.openURL(m.v) : Linking.openURL('https://www.youtube.com/results?search_query=' + encodeURIComponent(x.q))}
                    style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderTopWidth: 1, borderTopColor: t.line }}>
                    <View style={{ width: 46, height: 46, borderRadius: 14, backgroundColor: t.card2, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                      <T style={{ fontWeight: '800' }} color={C.str}>{x.m || '·'}</T>
                    </View>
                    <View style={{ flex: 1 }}>
                      <T style={{ fontWeight: '700' }}>{x.n}</T>
                      <T k="sub">{pr.txt}{x.bw ? '' : ' · +' + core.kmf(x.inc, x.inc % 1 ? 1 : 0) + ' kg'}{m && m.v ? ' · vídeo' : ''}</T>
                    </View>
                  </Pressable>
                );
              })}
            </Card>
          );
        })}
        <T k="sub">Pra editar a divisão e registrar as séries, usa o PWA por enquanto: os dados são os mesmos via Supabase.</T>
      </ScrollView>
    </SafeAreaView>
  );
}
