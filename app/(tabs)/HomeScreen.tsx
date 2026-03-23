import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors as C } from '../constants/colors';
import { WF_DATA, ACT_DATA } from '../constants/data';
import { Badge } from '../components/Badge';
import { IBox } from '../components/IBox';
import { LangToggle } from '../components/LangToggle';
import { Lang, Translations } from '../constants/translations';

interface HomeScreenProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  onWfPress: (key: string) => void;
  onSeeAll: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ lang, setLang, onWfPress, onSeeAll }) => {
  const t = Translations[lang];
  const isAr = lang === 'ar';

  return (
    <View style={{ flex: 1 }}>
      {/* Header */}
      <View style={[s.header, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
        <View>
          <Text style={[s.greeting, { textAlign: isAr ? 'right' : 'left' }]}>{t.greeting}</Text>
          <Text style={[s.name, { textAlign: isAr ? 'right' : 'left' }]}>{t.name}</Text>
        </View>
        <LangToggle lang={lang} onChange={setLang} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* n8n card */}
        <View style={[s.n8nCard, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
          <View style={s.n8nLogo}>
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 13 }}>n8n</Text>
          </View>
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={[s.n8nName, { textAlign: isAr ? 'right' : 'left' }]}>{t.n8nConnected}</Text>
            <Text style={[s.n8nUrl, { textAlign: isAr ? 'right' : 'left' }]}>n8n.ayal.cloud · railway.app</Text>
          </View>
          <Badge text={t.active} type="green" />
        </View>

        {/* Stats */}
        <View style={s.statsRow}>
          {[
            { num: '4',   label: t.workflows, col: C.green  },
            { num: '128', label: t.runToday,  col: C.blue   },
            { num: '43',  label: t.credits,   col: C.orange },
          ].map((st, i) => (
            <View key={i} style={s.statCard}>
              <Text style={[s.statNum, { color: st.col }]}>{st.num}</Text>
              <Text style={s.statLabel}>{st.label}</Text>
            </View>
          ))}
        </View>

        {/* Active Workflows */}
        <View style={[s.secH, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
          <Text style={s.secT}>{t.activeWf}</Text>
          <TouchableOpacity onPress={onSeeAll}>
            <Text style={s.secL}>{t.seeAll}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}>
          {WF_DATA.map((w, i) => (
            <TouchableOpacity key={w.key} style={s.wfCard} activeOpacity={0.7} onPress={() => onWfPress(w.key)}>
              <View style={{ marginBottom: 10 }}>
                <IBox icon={w.icon} bg={w.bg} col={w.col} size={40} radius={11} />
              </View>
              <Text style={s.wfCardName}>{t.wfNames[i]}</Text>
              <Text style={s.wfCardRuns}>{t.wfMetas[i].split('·')[1]?.trim()}</Text>
              <Badge text={t.wfBadge[i]} type={w.badge} />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Activity */}
        <View style={[s.secH, { flexDirection: isAr ? 'row-reverse' : 'row', marginTop: 8 }]}>
          <Text style={s.secT}>{t.recentActivity}</Text>
        </View>

        <View style={[s.card, { marginHorizontal: 16, marginBottom: 24 }]}>
          {ACT_DATA.map((a, i) => (
            <View
              key={i}
              style={[
                s.actItem,
                { flexDirection: isAr ? 'row-reverse' : 'row' },
                i === ACT_DATA.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <IBox icon={a.icon} bg={a.bg} col={a.col} size={36} radius={10} />
              <View style={{ flex: 1, marginHorizontal: 12 }}>
                <Text style={[s.actTitle, { textAlign: isAr ? 'right' : 'left' }]}>{t.actNames[i]}</Text>
                <Text style={[s.actSub, a.err && { color: C.red }, { textAlign: isAr ? 'right' : 'left' }]}>
                  {t.actSubs[i]}
                </Text>
              </View>
              <Text style={s.actTime}>{a.time}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const s = StyleSheet.create({
  header: {
    paddingHorizontal: 20, paddingTop: 6, paddingBottom: 16,
    backgroundColor: C.bg, alignItems: 'center', justifyContent: 'space-between',
  },
  greeting: { fontSize: 13, color: C.text2 },
  name: { fontSize: 28, fontWeight: '700', color: C.text, letterSpacing: -0.3 },
  n8nCard: {
    marginHorizontal: 16, marginBottom: 16, padding: 14,
    backgroundColor: C.bg2, borderRadius: 20, borderWidth: 1, borderColor: C.border,
    alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  n8nLogo: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: '#ea4b71', alignItems: 'center', justifyContent: 'center',
  },
  n8nName: { fontSize: 14, fontWeight: '600', color: C.text },
  n8nUrl: { fontSize: 11, color: C.text3, marginTop: 2 },
  statsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginBottom: 16 },
  statCard: {
    flex: 1, backgroundColor: C.bg2, borderRadius: 16, borderWidth: 1,
    borderColor: C.border, padding: 14, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 3, elevation: 1,
  },
  statNum: { fontSize: 24, fontWeight: '700', letterSpacing: -0.5 },
  statLabel: { fontSize: 10, color: C.text3, marginTop: 4, textAlign: 'center' },
  secH: { paddingHorizontal: 20, paddingVertical: 4, marginBottom: 10, alignItems: 'center', justifyContent: 'space-between' },
  secT: { fontSize: 17, fontWeight: '600', letterSpacing: -0.3, color: C.text },
  secL: { fontSize: 13, color: C.blue, fontWeight: '500' },
  wfCard: {
    width: 158, backgroundColor: C.bg2, borderRadius: 16, borderWidth: 1,
    borderColor: C.border, padding: 14, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  wfCardName: { fontSize: 13, fontWeight: '600', marginBottom: 3, letterSpacing: -0.1, color: C.text },
  wfCardRuns: { fontSize: 11, color: C.text3, marginBottom: 10 },
  card: { backgroundColor: C.bg2, borderRadius: 20, borderWidth: 1, borderColor: C.border, overflow: 'hidden' },
  actItem: { alignItems: 'center', padding: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: C.border },
  actTitle: { fontSize: 13, fontWeight: '500', color: C.text },
  actSub: { fontSize: 11, color: C.text3, marginTop: 2 },
  actTime: { fontSize: 11, color: C.text3 },
});
