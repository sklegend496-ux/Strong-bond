import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lessons } from '../data';
import { colors, card } from '../theme';

export default function LearnScreen() {
  const [open, setOpen] = useState(null);
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      <Text style={s.h}>Lessons</Text>
      {lessons.map((l) => (
        <TouchableOpacity key={l.id} activeOpacity={0.9} style={card} onPress={() => setOpen(open === l.id ? null : l.id)}>
          <View style={s.row}>
            <View style={s.icon}><Ionicons name={l.icon} size={22} color={colors.primary} /></View>
            <View style={{ flex: 1 }}>
              <Text style={s.title}>{l.title}</Text>
              <Text style={s.meta}>{l.mins} min read</Text>
            </View>
            <Ionicons name={open === l.id ? 'chevron-up' : 'chevron-down'} size={20} color={colors.muted} />
          </View>
          <View style={s.bar}><View style={[s.fill, { width: `${l.progress * 100}%` }]} /></View>
          {open === l.id && <Text style={s.body}>{l.body}</Text>}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  h: { fontSize: 22, fontWeight: '800', color: colors.text, marginBottom: 14 },
  row: { flexDirection: 'row', alignItems: 'center' },
  icon: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { color: colors.muted, fontSize: 12, marginTop: 2 },
  bar: { height: 6, backgroundColor: colors.border, borderRadius: 3, marginTop: 14 },
  fill: { height: 6, backgroundColor: colors.primary, borderRadius: 3 },
  body: { marginTop: 14, color: colors.text, lineHeight: 22, fontSize: 14.5 },
});
