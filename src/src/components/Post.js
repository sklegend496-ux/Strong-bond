import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, card } from '../theme';

export default function Post({ p }) {
  const [liked, setLiked] = useState(false);
  return (
    <View style={card}>
      <View style={s.row}>
        <View style={s.avatar}><Text style={s.av}>{p.user[0]}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={s.name}>{p.user}</Text>
          <Text style={s.meta}>{p.handle} • {p.time}</Text>
        </View>
        <Text style={s.tag}>{p.tag}</Text>
      </View>
      <Text style={s.text}>{p.text}</Text>
      <View style={s.actions}>
        <TouchableOpacity style={s.act} onPress={() => setLiked(!liked)}>
          <Ionicons name={liked ? 'heart' : 'heart-outline'} size={20} color={liked ? colors.accent : colors.muted} />
          <Text style={s.cnt}>{p.likes + (liked ? 1 : 0)}</Text>
        </TouchableOpacity>
        <View style={s.act}>
          <Ionicons name="chatbubble-outline" size={19} color={colors.muted} />
          <Text style={s.cnt}>{p.comments}</Text>
        </View>
        <Ionicons name="share-social-outline" size={19} color={colors.muted} />
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  av: { color: colors.primary, fontWeight: '800', fontSize: 16 },
  name: { fontWeight: '700', color: colors.text, fontSize: 15 },
  meta: { color: colors.muted, fontSize: 12 },
  tag: { backgroundColor: colors.primarySoft, color: colors.primary, fontSize: 11, fontWeight: '700', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, overflow: 'hidden' },
  text: { color: colors.text, fontSize: 15, lineHeight: 22 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  act: { flexDirection: 'row', alignItems: 'center' },
  cnt: { marginLeft: 6, color: colors.muted, fontSize: 13 },
});
