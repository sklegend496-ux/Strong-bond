import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors, card } from '../theme';

const stats = [['Posts', 12], ['Followers', 84], ['Streak', '7d']];
const progress = [['Trust', 1], ['Respect', 0.6], ['Emotional Availability', 0.2], ['Communication', 0]];

export default function ProfileScreen() {
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      <View style={[card, { alignItems: 'center' }]}>
        <View style={s.avatar}><Text style={s.av}>Y</Text></View>
        <Text style={s.name}>Your Name</Text>
        <Text style={s.meta}>@yourhandle • Building healthy love 💚</Text>
        <View style={s.stats}>
          {stats.map(([l, v]) => (
            <View key={l} style={{ alignItems: 'center' }}><Text style={s.sv}>{v}</Text><Text style={s.meta}>{l}</Text></View>
          ))}
        </View>
      </View>
      <Text style={s.h}>Your progress</Text>
      <View style={card}>
        {progress.map(([l, p]) => (
          <View key={l} style={{ marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={s.label}>{l}</Text><Text style={s.meta}>{Math.round(p * 100)}%</Text>
            </View>
            <View style={s.bar}><View style={[s.fill, { width: `${p * 100}%` }]} /></View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  av: { fontSize: 34, fontWeight: '800', color: colors.primary },
  name: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: 10 },
  meta: { color: colors.muted, fontSize: 13, marginTop: 2 },
  stats: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginTop: 18 },
  sv: { fontSize: 18, fontWeight: '800', color: colors.text },
  h: { fontSize: 20, fontWeight: '800', color: colors.text, marginVertical: 10 },
  label: { color: colors.text, fontWeight: '600' },
  bar: { height: 8, backgroundColor: colors.border, borderRadius: 4, marginTop: 6 },
  fill: { height: 8, backgroundColor: colors.primary, borderRadius: 4 },
});
