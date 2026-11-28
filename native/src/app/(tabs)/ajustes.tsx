import { useEffect, useState } from 'react';
import { Alert, ScrollView, Switch, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as sync from '@/lib/sync';
import { cloud, pull, useStore } from '@/lib/store';
import { getPrefs, Prefs, PREFS0, reschedule, setPrefs } from '@/lib/notify';
import { Btn, Card, T, useTheme } from '@/lib/ui';

export default function Ajustes() {
  useStore();
  const t = useTheme(), c0 = sync.getCfg();
  const [url, setUrl] = useState(c0?.url || ''), [key, setKey] = useState(c0?.key || ''), [code, setCode] = useState(c0?.code || '');
  const [pf, setPf] = useState<Prefs>(PREFS0);
  useEffect(() => { getPrefs().then(setPf); }, []);
  const inp = { backgroundColor: t.card2, color: t.ink, borderRadius: 12, padding: 12, fontSize: 15, marginTop: 6 };

  async function connect() {
    if (!/^https:\/\/.+/.test(url) || key.length < 20 || code.length < 20) { Alert.alert('Confere URL, chave e código (mín. 20 caracteres)'); return; }
    await sync.setCfg({ url: url.trim(), key: key.trim(), code: code.trim() });
    await pull();
    Alert.alert(cloud === 'nuvem' ? 'Nuvem conectada' : 'Não conectou', cloud === 'nuvem' ? 'Mesmos dados do PWA.' : 'Confere os dados e o SQL em supabase/schema.sql.');
  }
  const flip = (f: keyof Prefs) => { const n = { ...pf, [f]: !pf[f] }; setPf(n); setPrefs(n); };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <T k="h1" style={{ marginBottom: 12 }}>Ajustes</T>
        <Card>
          <T k="h2">Lembretes</T>
          {([['agua', 'Água (8h às 20h, de 2 em 2 h)'], ['sono', 'Check-in de sono às ' + pf.sonoHora], ['treino', 'Treino do dia às ' + pf.treinoHora]] as const).map(([f, l]) => (
            <View key={f} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 }}>
              <T style={{ flex: 1 }}>{l}</T><Switch value={!!pf[f]} onValueChange={() => flip(f)} />
            </View>
          ))}
          <Btn title="Reagendar agora" ghost onPress={async () => Alert.alert(`${await reschedule()} lembretes agendados`)} />
        </Card>
        <Card>
          <T k="h2">Nuvem (Supabase)</T>
          <T k="sub">Usa o mesmo URL, chave e código do PWA: os dois apps ficam com os mesmos dados. Status: {cloud}.</T>
          <TextInput style={inp} placeholder="https://xxxx.supabase.co" placeholderTextColor={t.mut} value={url} onChangeText={setUrl} autoCapitalize="none" autoCorrect={false} />
          <TextInput style={inp} placeholder="Chave anon (public)" placeholderTextColor={t.mut} value={key} onChangeText={setKey} autoCapitalize="none" autoCorrect={false} />
          <TextInput style={inp} placeholder="Código de sincronização" placeholderTextColor={t.mut} value={code} onChangeText={setCode} autoCapitalize="none" autoCorrect={false} secureTextEntry />
          <Btn title="Conectar e sincronizar" onPress={connect} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
