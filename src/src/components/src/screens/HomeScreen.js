import React, { useState } from 'react';
import { FlatList, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Post from '../components/Post';
import { posts as initial } from '../data';
import { colors, card } from '../theme';

export default function HomeScreen() {
  const [posts, setPosts] = useState(initial);
  const [text, setText] = useState('');
  const add = () => {
    if (!text.trim()) return;
    setPosts([{ id: String(Date.now()), user: 'You', handle: '@you', time: 'now', text, likes: 0, comments: 0, tag: 'Thought' }, ...posts]);
    setText('');
  };
  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 16 }}
      data={posts}
      keyExtractor={(i) => i.id}
      renderItem={({ item }) => <Post p={item} />}
      ListHeaderComponent={
        <View style={card}>
          <TextInput style={s.input} placeholder="Share a relationship thought or tip..." placeholderTextColor={colors.muted} value={text} onChangeText={setText} multiline />
          <TouchableOpacity style={s.btn} onPress={add}><Text style={s.btnT}>Post</Text></TouchableOpacity>
        </View>
      }
    />
  );
}
const s = StyleSheet.create({
  input: { minHeight: 50, fontSize: 15, color: colors.text },
  btn: { alignSelf: 'flex-end', backgroundColor: colors.primary, paddingHorizontal: 22, paddingVertical: 9, borderRadius: 20, marginTop: 8 },
  btnT: { color: '#fff', fontWeight: '700' },
});
