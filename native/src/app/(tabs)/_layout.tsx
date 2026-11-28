import { Tabs } from 'expo-router';
import { C, useTheme } from '@/lib/ui';

export default function TabsLayout() {
  const t = useTheme();
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: C.run, tabBarStyle: { backgroundColor: t.card, borderTopColor: t.line } }}>
      <Tabs.Screen name="index" options={{ title: 'Hoje' }} />
      <Tabs.Screen name="correr" options={{ title: 'Correr', tabBarActiveTintColor: C.run }} />
      <Tabs.Screen name="forca" options={{ title: 'Força', tabBarActiveTintColor: C.str }} />
      <Tabs.Screen name="ajustes" options={{ title: 'Ajustes' }} />
    </Tabs>
  );
}
