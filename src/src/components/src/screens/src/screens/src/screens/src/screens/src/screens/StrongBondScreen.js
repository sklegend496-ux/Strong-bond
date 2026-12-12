import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { bondQuestions, bondActivities } from '../data';
import { colors, card } from '../theme';

export default function StrongBondScreen() {
  const [i, setI] = useState(0);
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      <View style={[card, { backgroundColor: colors.primary }]}>
        <Text style={s.label}>QUESTION FOR TWO</Text>
        <Text style={s.q}>{bondQuestions[i]}</Text>
        <TouchableOpacity style={s.next} onPress={() => setI((i + 1) % bondQuestions.length)}>
          <Text style={{ color: colors.primary, fontWeight: '700' }}>Next question</Text>
        </TouchableOpacity>
      </View>
      <Text style={s.h}>Activities</Text>
      {bondActivities.map((a) => (
        <View key={a.title} style={[card, { flexDirection: 'row', alignItems: 'center' }]}>
          <View style={s.icon}><Ionicons name={a.icon} size={22} color={colors.accent} /></View>
          <View><Text style={s.title}>{a.title}</Text><Text style={s.meta}>{a.sub}</Text></View>
        </View>
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  label: { color: '#BFE3D8', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  q: { color: '#fff', fontSize: 22, fontWeight: '800', marginVertical: 14, lineHeight: 30 },
  next: { backgroundColor: '#fff', alignSelf: 'flex-start', paddingHorizontal: 18, paddingVertical: 9, borderRadius: 20 },
  h: { fontSize: 20, fontWeight: '800', color: colors.text, marginVertical: 10 },
  icon: { width: 44, height: 44, borderRadius: 14, backgroundColor: '#FCE9E7', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { color: colors.muted, fontSize: 13, marginTop: 2 },
});
