// Cores e peças de interface. Mesma paleta do PWA: corrida coral, força violeta, sono azul.
import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, useColorScheme, ViewStyle } from 'react-native';

export const C = { run: '#ff5a36', str: '#6b5cff', slp: '#2b9ae6', ok: '#12a865', bad: '#e5383b' };
export function useTheme() {
  const dark = useColorScheme() === 'dark';
  return dark
    ? { bg: '#0d0f13', card: '#171a21', card2: '#20242c', ink: '#f2f4f7', mut: '#8e97a7', line: '#2a2f39', dark }
    : { bg: '#f2f3f6', card: '#ffffff', card2: '#eceef2', ink: '#11141a', mut: '#646d7c', line: '#e2e5ea', dark };
}

export function Card({ children, color, style }: { children: ReactNode; color?: string; style?: ViewStyle }) {
  const t = useTheme();
  return <View style={[s.card, { backgroundColor: color || t.card }, style]}>{children}</View>;
}
export function T({ children, k = 'body', color, style }: { children: ReactNode; k?: 'h1' | 'h2' | 'body' | 'sub' | 'num'; color?: string; style?: any }) {
  const t = useTheme();
  return <Text style={[s[k], { color: color || (k === 'sub' ? t.mut : t.ink) }, style]}>{children}</Text>;
}
export function Btn({ title, onPress, color = C.str, ghost, disabled }: { title: string; onPress: () => void; color?: string; ghost?: boolean; disabled?: boolean }) {
  const t = useTheme();
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.btn, { backgroundColor: ghost ? t.card2 : color, opacity: disabled ? 0.4 : pressed ? 0.8 : 1 }]}>
      <Text style={[s.btnT, { color: ghost ? t.ink : '#fff' }]}>{title}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  card: { borderRadius: 22, padding: 16, marginBottom: 12 },
  h1: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5 },
  h2: { fontSize: 22, fontWeight: '800', marginVertical: 4 },
  body: { fontSize: 16 },
  sub: { fontSize: 14, marginVertical: 2 },
  num: { fontSize: 34, fontWeight: '800', fontVariant: ['tabular-nums'] },
  btn: { minHeight: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, marginTop: 8 },
  btnT: { fontSize: 17, fontWeight: '700' },
});
