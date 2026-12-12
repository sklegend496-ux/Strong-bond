import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { flags, quiz, challenges } from '../data';
import { colors, card } from '../theme';

function Back({ onPress }) {
  return <TouchableOpacity onPress={onPress} style={{ marginBottom: 12 }}><Text style={{ color: colors.primary, fontWeight: '700' }}>‹ All games</Text></TouchableOpacity>;
}

function Flags({ back }) {
  const [i, setI] = useState(0); const [score, setScore] = useState(0); const [fb, setFb] = useState(null);
  if (i >= flags.length) return (<View><Back onPress={back} /><View style={card}><Text style={s.big}>Score: {score}/{flags.length}</Text><TouchableOpacity style={s.btn} onPress={() => { setI(0); setScore(0); setFb(null); }}><Text style={s.btnT}>Play again</Text></TouchableOpacity></View></View>);
  const pick = (a) => { if (fb) return; const ok = a === flags[i].a; if (ok) setScore(score + 1); setFb(ok); setTimeout(() => { setFb(null); setI(i + 1); }, 700); };
  return (
    <View><Back onPress={back} />
      <View style={card}>
        <Text style={s.meta}>{i + 1} / {flags.length}</Text>
        <Text style={s.big}>{flags[i].t}</Text>
        {fb !== null && <Text style={{ color: fb ? colors.green : colors.red, fontWeight: '700', marginTop: 8 }}>{fb ? 'Correct!' : 'Not quite'}</Text>}
        <View style={{ flexDirection: 'row', marginTop: 18 }}>
          <TouchableOpacity style={[s.flag, { backgroundColor: colors.green }]} onPress={() => pick('green')}><Text style={s.btnT}>🟢 Green</Text></TouchableOpacity>
          <TouchableOpacity style={[s.flag, { backgroundColor: colors.red }]} onPress={() => pick('red')}><Text style={s.btnT}>🔴 Red</Text></TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function Quiz({ back }) {
  const [i, setI] = useState(0); const [sel, setSel] = useState(null);
  if (i >= quiz.length) return (<View><Back onPress={back} /><View style={card}><Text style={s.big}>Quiz complete 💞</Text><Text style={s.meta}>Compare answers with your partner!</Text><TouchableOpacity style={s.btn} onPress={() => { setI(0); setSel(null); }}><Text style={s.btnT}>Restart</Text></TouchableOpacity></View></View>);
  return (
    <View><Back onPress={back} />
      <View style={card}>
        <Text style={s.meta}>Question {i + 1} / {quiz.length}</Text>
        <Text style={s.big}>{quiz[i].q}</Text>
        {quiz[i].o.map((o) => (
          <TouchableOpacity key={o} style={[s.opt, sel === o && s.optOn]} onPress={() => setSel(o)}>
            <Text style={{ color: sel === o ? '#fff' : colors.text, fontWeight: '600' }}>{o}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={[s.btn, !sel && { opacity: 0.4 }]} disabled={!sel} onPress={() => { setI(i + 1); setSel(null); }}><Text style={s.btnT}>Next</Text></TouchableOpacity>
      </View>
    </View>
  );
}

function Challenges({ back }) {
  const [done, setDone] = useState({});
  return (
    <View><Back onPress={back} />
      {challenges.map((c, k) => (
        <TouchableOpacity key={k} style={[card, { flexDirection: 'row', alignItems: 'center' }]} onPress={() => setDone({ ...done, [k]: !done[k] })}>
          <Ionicons name={done[k] ? 'checkmark-circle' : 'ellipse-outline'} size={26} color={done[k] ? colors.green : colors.muted} />
          <Text style={[s.text, { marginLeft: 12, flex: 1 }, done[k] && { textDecorationLine: 'line-through', color: colors.muted }]}>{c}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default function GamesScreen() {
  const [mode, setMode] = useState(null);
  const back = () => setMode(null);
  const menu = [
    { k: 'quiz', icon: 'help-circle', t: 'Couple Quiz', d: 'How well do you know each other?' },
    { k: 'flags', icon: 'flag', t: 'Green Flag vs Red Flag', d: 'Spot the signs quickly' },
    { k: 'challenge', icon: 'trophy', t: 'Relationship Challenges', d: 'Small daily actions' },
  ];
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }}>
      {mode === 'quiz' ? <Quiz back={back} /> : mode === 'flags' ? <Flags back={back} /> : mode === 'challenge' ? <Challenges back={back} /> : (
        <>
          <Text style={s.h}>Games</Text>
          {menu.map((m) => (
            <TouchableOpacity key={m.k} style={[card, { flexDirection: 'row', alignItems: 'center' }]} onPress={() => setMode(m.k)}>
              <View style={s.icon}><Ionicons name={m.icon} size={24} color={colors.primary} /></View>
              <View style={{ flex: 1 }}><Text style={s.title}>{m.t}</Text><Text style={s.meta}>{m.d}</Text></View>
              <Ionicons name="chevron-forward" size={20} color={colors.muted} />
            </TouchableOpacity>
          ))}
        </>
      )}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  h: { fontSize: 22, fontWeight: '800', color: colors.text, marginBottom: 14 },
  big: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: 6 },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { color: colors.muted, fontSize: 13, marginTop: 2 },
  text: { color: colors.text, fontSize: 15 },
  icon: { width: 48, height: 48, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  btn: { backgroundColor: colors.primary, borderRadius: 20, paddingVertical: 12, alignItems: 'center', marginTop: 16 },
  btnT: { color: '#fff', fontWeight: '700' },
  flag: { flex: 1, paddingVertical: 14, borderRadius: 16, alignItems: 'center', marginHorizontal: 4 },
  opt: { borderWidth: 1.5, borderColor: colors.border, borderRadius: 14, padding: 14, marginTop: 10 },
  optOn: { backgroundColor: colors.primary, borderColor: colors.primary },
});
