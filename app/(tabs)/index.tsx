import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  Platform, SafeAreaView, StatusBar, ActivityIndicator,
} from 'react-native';
import { Colors as C } from '../../constants/colors';
import { useLang } from '../../hooks/useLang';
import { QUICK_DATA } from '../../constants/data';
import { HomeScreen } from './HomeScreen';
import { WorkflowsScreen } from './WorkflowsScreen';
import { ChatScreen } from './ChatScreen';
import { ProfileScreen } from './ProfileScreen';
import { Sheet } from '../../components/Sheet';
import { IBox } from '../../components/IBox';
import { Icon } from '../../components/Icon';

// ── Tab type ───────────────────────────────────────
type Tab = 'home' | 'workflows' | 'chat' | 'profile';

// ── Main App ───────────────────────────────────────
export default function Index() {
  const { lang, setLang, t, isAr } = useLang();
  const [tab, setTab] = useState<Tab>('home');

  // Build sheet state
  const [shBuild, setShBuild]       = useState<{ key: string; idx: number } | null>(null);
  const [buildSteps, setBuildSteps] = useState<{ text: string; done: boolean }[]>([]);
  const [buildDone, setBuildDone]   = useState(false);
  const [buildTitle, setBuildTitle] = useState('');

  // ── Start build ──────────────────────────────
  const startBuild = (key: string, idx: number) => {
    setBuildSteps([]);
    setBuildDone(false);
    setBuildTitle(t.building + t.quickNames[idx] + '...');
    setShBuild({ key, idx });

    const steps = t.buildSteps[key] || t.buildSteps.chat;
    steps.forEach((step, i) => {
      setTimeout(() => {
        setBuildSteps(prev => [...prev, { text: step, done: false }]);
        setTimeout(() => {
          setBuildSteps(prev =>
            prev.map((s, si) => si === i ? { ...s, done: true } : s)
          );
          if (i === steps.length - 1) {
            setBuildTitle(t.quickNames[idx] + t.done2);
            setBuildDone(true);
          }
        }, 700);
      }, i * 900);
    });
  };

  // ── Nav items ─────────────────────────────────
  const NAV: { icon: string; key: Tab; label: string }[] = [
    { icon: 'home', key: 'home',      label: t.home      },
    { icon: 'bolt', key: 'workflows', label: t.workflows  },
    { icon: 'chat', key: 'chat',      label: t.chat      },
    { icon: 'user', key: 'profile',   label: t.profile   },
  ];

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* ── Screens ── */}
      <View style={{ flex: 1 }}>
        {tab === 'home' && (
          <HomeScreen
            lang={lang}
            setLang={setLang}
            onWfPress={() => {}}
            onSeeAll={() => setTab('workflows')}
          />
        )}
        {tab === 'workflows' && (
          <WorkflowsScreen
            lang={lang}
            onOpenChat={() => setTab('chat')}
            onStartBuild={startBuild}
          />
        )}
        {tab === 'chat' && (
          <ChatScreen lang={lang} />
        )}
        {tab === 'profile' && (
          <ProfileScreen lang={lang} setLang={setLang} />
        )}
      </View>

      {/* ── Bottom Nav ── */}
      <View style={s.bnav}>
        {NAV.map(item => (
          <TouchableOpacity
            key={item.key}
            style={s.bn}
            onPress={() => setTab(item.key)}
            activeOpacity={0.7}
          >
            <Icon
              name={item.icon}
              size={22}
              color={tab === item.key ? C.text : C.text3}
            />
            <Text style={[
              s.bnLabel,
              { color: tab === item.key ? C.text : C.text3 },
              tab === item.key && { fontWeight: '600' },
            ]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Build Sheet ── */}
      <Sheet
        visible={!!shBuild}
        onClose={() => { setShBuild(null); setBuildSteps([]); }}
      >
        <View style={s.buildBody}>
          {shBuild && (
            <IBox
              icon={QUICK_DATA.find(q => q.key === shBuild.key)?.icon || 'bolt'}
              bg={C.bg4}
              col={C.text}
              size={60}
              radius={16}
            />
          )}
          <Text style={[s.buildTitle, { textAlign: 'center', marginTop: 14 }]}>
            {buildTitle}
          </Text>
          <Text style={[s.buildSub, { textAlign: 'center' }]}>
            {t.buildSub}
          </Text>

          <View style={s.buildSteps}>
            {buildSteps.map((step, i) => (
              <View key={i} style={[s.buildStep, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
                {step.done
                  ? <Icon name="check" size={16} color={C.green} />
                  : <ActivityIndicator size="small" color={C.text3} />
                }
                <Text style={{
                  fontSize: 13, marginHorizontal: 10, flex: 1,
                  textAlign: isAr ? 'right' : 'left', color: C.text,
                }}>
                  {step.text.replace('...', '')}
                </Text>
              </View>
            ))}
          </View>

          {buildDone && (
            <TouchableOpacity
              style={s.btnP}
              onPress={() => { setShBuild(null); setBuildSteps([]); setTab('workflows'); }}
            >
              <Text style={s.btnPTxt}>{t.done}</Text>
            </TouchableOpacity>
          )}
        </View>
      </Sheet>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  bnav: {
    flexDirection: 'row',
    backgroundColor: 'rgba(245,245,247,0.95)',
    borderTopWidth: 1, borderTopColor: C.border,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 24 : 10,
  },
  bn: {
    flex: 1, alignItems: 'center', gap: 4, paddingVertical: 4,
  },
  bnLabel: { fontSize: 10, letterSpacing: 0.1 },
  buildBody: { padding: 20, alignItems: 'center' },
  buildTitle: { fontSize: 20, fontWeight: '700', letterSpacing: -0.3, color: C.text },
  buildSub: { fontSize: 13, color: C.text2, marginBottom: 20, marginTop: 6 },
  buildSteps: { width: '100%', gap: 8, marginBottom: 20 },
  buildStep: {
    alignItems: 'center', padding: 11, paddingHorizontal: 13,
    backgroundColor: C.bg4, borderRadius: 11,
    borderWidth: 1, borderColor: C.border, gap: 10,
  },
  btnP: {
    backgroundColor: C.text, borderRadius: 14,
    padding: 14, alignItems: 'center', width: '100%',
  },
  btnPTxt: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
