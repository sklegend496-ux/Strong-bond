import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { topics } from '../data';
import { colors, card } from '../theme';

export default function CommunityScreen() {
  const [joined, setJoined] = useState({});
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      <Text style={s.h}>Discussions</Text>
      {topics.map((t) => (
        <View key={t.id} style={card}>
          <Text style={s.title}>{t.title}</Text>
          <Text style={s.meta}>{t.replies} replies • {t.members.toLocaleString()} members</Text>
          <TouchableOpacity style={[s.btn, joined[t.id] && s.btnOn]} onPress={() => setJoined({ ...joined, [t.id]: !joined[t.id] })}>
            <Ionicons name={joined[t.id] ? 'checkmark' : 'add'} size={16} color={joined[t.id] ? '#fff' : colors.primary} />
            <Text style={[s.btnT, joined[t.id] && { color: '#fff' }]}>{joined[t.id] ? 'Joined' : 'Join'}</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  h: { fontSize: 22, fontWeight: '800', color: colors.text, marginBottom: 14 },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { color: colors.muted, marginTop: 4, fontSize: 13 },
  btn: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', borderWidth: 1.5, borderColor: colors.primary, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 6, marginTop: 12 },
  btnOn: { backgroundColor: colors.primary },
  btnT: { color: colors.primary, fontWeight: '700', marginLeft: 4 },
});
