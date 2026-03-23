import React, { useState, useRef, useCallback } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';
import { Colors as C } from '../../constants/colors';
import { AGENTS, CHAIN_CONFIG, AgentKey } from '../../constants/data';
import { Translations, Lang } from '../../constants/translations';
import { IBox } from '../../components/IBox';
import { Sheet } from '../../components/Sheet';
import { Icon } from '../../components/Icon';

// ── Types ──────────────────────────────────────────
interface Message {
  id: number;
  role: 'user' | 'ai' | 'think';
  text?: string;
  agent?: AgentKey;
  step?: number;
  total?: number;
}

interface ChatScreenProps {
  lang: Lang;
}

// ── Component ──────────────────────────────────────
export const ChatScreen: React.FC<ChatScreenProps> = ({ lang }) => {
  const t = Translations[lang];
  const isAr = lang === 'ar';

  const [messages, setMessages]     = useState<Message[]>([]);
  const [inputText, setInputText]   = useState('');
  const [busy, setBusy]             = useState(false);
  const [curAgent, setCurAgent]     = useState<AgentKey>('claude');
  const [chainSel, setChainSel]     = useState<AgentKey[]>(['claude']);
  const [shAgents, setShAgents]     = useState(false);

  const scrollRef = useRef<ScrollView>(null);

  // ── Chain toggle ───────────────────────────────
  const toggleChain = (id: AgentKey) => {
    setChainSel(prev =>
      prev.includes(id)
        ? prev.length > 1 ? prev.filter(x => x !== id) : prev
        : [...prev, id]
    );
  };

  // ── Scroll to bottom ───────────────────────────
  const scrollDown = () =>
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);

  // ── Call Claude API ────────────────────────────
  const callAI = async (userMsg: string, system: string): Promise<string> => {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 800,
        system,
        messages: [{ role: 'user', content: userMsg }],
      }),
    });
    const data = await res.json();
    return data.content?.[0]?.text || '...';
  };

  // ── Send message ───────────────────────────────
  const send = useCallback(async (overrideText?: string) => {
    const text = (overrideText || inputText).trim();
    if (!text || busy) return;

    setInputText('');
    setBusy(true);

    // Add user message
    const userId = Date.now();
    setMessages(prev => [...prev, { id: userId, role: 'user', text }]);
    scrollDown();

    try {
      if (chainSel.length > 1) {
        // ── AI Chain mode ──
        let currentMsg = text;

        for (let i = 0; i < chainSel.length; i++) {
          const agKey = chainSel[i];
          const thinkId = Date.now() + i;

          setMessages(prev => [...prev, {
            id: thinkId, role: 'think', agent: agKey,
            step: i + 1, total: chainSel.length,
          }]);
          scrollDown();

          const system = i === 0
            ? (isAr
              ? `أنت ${agKey} في تطبيق Eyal. أجب بإيجاز بالعربية.`
              : `You are ${agKey} in Eyal. Reply concisely.`)
            : (isAr
              ? `أنت ${agKey}. السؤال الأصلي: "${text}". أضف تحليلك بالعربية.`
              : `You are ${agKey}. Original: "${text}". Add your analysis.`);

          const reply = await callAI(currentMsg, system);

          setMessages(prev =>
            prev
              .filter(m => m.id !== thinkId)
              .concat({ id: Date.now() + i + 100, role: 'ai', agent: agKey, text: reply })
          );
          scrollDown();

          currentMsg = `Original: "${text}"\nPrevious: "${reply}"\nAdd your view:`;
        }
      } else {
        // ── Single AI mode ──
        const thinkId = Date.now() + 1;
        setMessages(prev => [...prev, { id: thinkId, role: 'think', agent: curAgent }]);
        scrollDown();

        const system = isAr
          ? `أنت ${curAgent} في تطبيق Eyal. أجب بإيجاز بالعربية.`
          : `You are ${curAgent} in Eyal. Reply concisely.`;

        const reply = await callAI(text, system);

        setMessages(prev =>
          prev
            .filter(m => m.id !== thinkId)
            .concat({ id: Date.now() + 200, role: 'ai', agent: curAgent, text: reply })
        );
        scrollDown();
      }
    } catch {
      setMessages(prev => [
        ...prev,
        { id: Date.now() + 300, role: 'ai', agent: curAgent, text: t.connFailed },
      ]);
    }

    setBusy(false);
    scrollDown();
  }, [inputText, busy, curAgent, chainSel, isAr, t]);

  // ── Render ─────────────────────────────────────
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      {/* Top bar */}
      <View style={[s.topbar, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
        <View style={s.crTag}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: C.text }}>43</Text>
          <Icon name="star" size={12} color="#f5a623" />
        </View>
        <View style={s.mdlTag}>
          <Text style={{ fontSize: 13, fontWeight: '500', color: C.text2 }}>Eyal 1.0</Text>
        </View>
        <TouchableOpacity onPress={() => setMessages([])} style={s.iaBtn}>
          <Icon name="edit" size={18} />
        </TouchableOpacity>
      </View>

      {/* Chain bar */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={s.chainBar}
        contentContainerStyle={{ alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 10 }}
      >
        <Text style={s.chainLabel}>{t.chain}</Text>
        {CHAIN_CONFIG.map((c, i) => (
          <React.Fragment key={c.id}>
            {i > 0 && <Text style={{ fontSize: 11, color: C.text3 }}>→</Text>}
            <TouchableOpacity
              style={[
                s.chainChip,
                chainSel.includes(c.id) && { borderColor: c.col, backgroundColor: c.col + '18' },
              ]}
              onPress={() => toggleChain(c.id)}
            >
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.col }} />
              <Text style={{
                fontSize: 12, fontWeight: '500',
                color: chainSel.includes(c.id) ? c.col : C.text2,
              }}>
                {c.label}
              </Text>
            </TouchableOpacity>
          </React.Fragment>
        ))}
      </ScrollView>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, gap: 14 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome */}
        {messages.length === 0 && (
          <View style={s.welcome}>
            <Text style={[s.welcomeTitle, { textAlign: 'center' }]}>{t.howHelp}</Text>
            {[t.showStatus, t.tryChain].map((chip, i) => (
              <TouchableOpacity key={i} style={s.chip} onPress={() => send(chip)}>
                <Icon name="close" size={12} color={C.text3} />
                <Text style={{ fontSize: 13, color: C.text2 }}>{chip}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Messages */}
        {messages.map(msg => {
          // User
          if (msg.role === 'user') return (
            <View key={msg.id} style={[
              s.msgRow,
              { flexDirection: isAr ? 'row' : 'row-reverse', alignSelf: 'flex-end' },
            ]}>
              <View style={[s.av, { backgroundColor: C.text, marginHorizontal: 8 }]}>
                <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>A</Text>
              </View>
              <View style={s.msgCol}>
                <Text style={[s.msgName, { textAlign: isAr ? 'left' : 'right' }]}>
                  {t.name}
                </Text>
                <View style={[
                  s.bub,
                  {
                    backgroundColor: C.text,
                    borderColor: C.text,
                    borderBottomRightRadius: isAr ? 17 : 5,
                    borderBottomLeftRadius: isAr ? 5 : 17,
                  },
                ]}>
                  <Text style={{ color: '#fff', fontSize: 14, lineHeight: 22 }}>{msg.text}</Text>
                </View>
              </View>
            </View>
          );

          // Thinking
          if (msg.role === 'think') {
            const ag = AGENTS[msg.agent as AgentKey] || AGENTS.claude;
            return (
              <View key={msg.id} style={[
                s.msgRow,
                { flexDirection: isAr ? 'row-reverse' : 'row' },
              ]}>
                <View style={[s.av, { backgroundColor: ag.bg }]}>
                  <Icon name={ag.icon} size={14} color={ag.col} />
                </View>
                <View style={[s.msgCol, { marginLeft: isAr ? 0 : 8, marginRight: isAr ? 8 : 0 }]}>
                  {msg.step && (
                    <Text style={[s.msgName, { textAlign: isAr ? 'right' : 'left' }]}>
                      {`${msg.step}/${msg.total} · ${msg.agent}`}
                    </Text>
                  )}
                  <View style={s.thinkBub}>
                    {[0, 1, 2].map(i => (
                      <View key={i} style={[s.td, { opacity: 0.4 + i * 0.2 }]} />
                    ))}
                  </View>
                </View>
              </View>
            );
          }

          // AI
          const ag = AGENTS[msg.agent as AgentKey] || AGENTS.claude;
          return (
            <View key={msg.id} style={[
              s.msgRow,
              { flexDirection: isAr ? 'row-reverse' : 'row' },
            ]}>
              <View style={[s.av, { backgroundColor: ag.bg }]}>
                <Icon name={ag.icon} size={14} color={ag.col} />
              </View>
              <View style={[s.msgCol, { marginLeft: isAr ? 0 : 8, marginRight: isAr ? 8 : 0 }]}>
                <Text style={[s.msgName, { textAlign: isAr ? 'right' : 'left' }]}>
                  {(msg.agent || 'claude').charAt(0).toUpperCase() + (msg.agent || 'claude').slice(1)}
                </Text>
                <View style={[
                  s.bub,
                  {
                    borderBottomLeftRadius: isAr ? 17 : 5,
                    borderBottomRightRadius: isAr ? 5 : 17,
                  },
                ]}>
                  <Text style={{ fontSize: 14, lineHeight: 22, color: C.text }}>{msg.text}</Text>
                </View>
                <Text style={[s.msgMeta, { textAlign: isAr ? 'right' : 'left' }]}>{t.via}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Input */}
      <View style={s.inpZone}>
        <View style={s.inpCard}>
          <TextInput
            style={[s.inpTxt, { textAlign: isAr ? 'right' : 'left' }]}
            placeholder={t.placeholder}
            placeholderTextColor={C.text3}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={2000}
            onSubmitEditing={() => send()}
          />
          <View style={[s.inpRow, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
            <TouchableOpacity style={s.iaBtn}>
              <Icon name="mic" size={18} />
            </TouchableOpacity>
            <TouchableOpacity style={s.iaBtn}>
              <Icon name="attach" size={18} />
            </TouchableOpacity>
            <View style={{ flex: 1 }} />
            <TouchableOpacity style={s.agTag} onPress={() => setShAgents(true)}>
              <Text style={{ fontSize: 12, fontWeight: '500', color: C.text2 }}>
                {curAgent.charAt(0).toUpperCase() + curAgent.slice(1)}
              </Text>
              <Icon name="chevr" size={10} color={C.text3} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[s.sendBtn, busy && { backgroundColor: C.bg3 }]}
              onPress={() => send()}
              disabled={busy}
            >
              {busy
                ? <ActivityIndicator size="small" color={C.text3} />
                : <Icon name="send" size={15} color="#fff" />
              }
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Agent picker sheet */}
      <Sheet visible={shAgents} onClose={() => setShAgents(false)} title={t.chooseAgent}>
        {(Object.entries(AGENTS) as [AgentKey, typeof AGENTS[AgentKey]][]).map(([key, ag]) => (
          <TouchableOpacity
            key={key}
            style={[s.agItem, { flexDirection: isAr ? 'row-reverse' : 'row' }]}
            onPress={() => { setCurAgent(key); setShAgents(false); }}
          >
            <View style={[s.agIco, { backgroundColor: ag.bg }]}>
              <Icon name={ag.icon} size={20} color={ag.col} />
            </View>
            <View style={{ flex: 1, marginHorizontal: 12 }}>
              <Text style={[s.agName, { textAlign: isAr ? 'right' : 'left' }]}>
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Text>
              <Text style={[s.agDesc, { textAlign: isAr ? 'right' : 'left' }]}>
                {t.agentDescs[key]}
              </Text>
            </View>
            {curAgent === key && (
              <View style={s.chk}>
                <Icon name="check" size={12} color="#fff" />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </Sheet>
    </KeyboardAvoidingView>
  );
};

const s = StyleSheet.create({
  topbar: {
    paddingHorizontal: 16, paddingTop: 6, paddingBottom: 10,
    backgroundColor: C.bg, borderBottomWidth: 1, borderBottomColor: C.border,
    alignItems: 'center', justifyContent: 'space-between',
  },
  crTag: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1, borderColor: C.border, backgroundColor: C.bg2,
  },
  mdlTag: {
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1, borderColor: C.border, backgroundColor: C.bg2,
  },
  iaBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  chainBar: {
    backgroundColor: C.bg4, borderBottomWidth: 1,
    borderBottomColor: C.border, maxHeight: 50,
  },
  chainLabel: { fontSize: 11, color: C.text3, fontWeight: '500' },
  chainChip: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 11, paddingVertical: 5,
    borderRadius: 20, borderWidth: 1, borderColor: C.border, backgroundColor: C.bg2,
  },
  welcome: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingTop: 60, gap: 14,
  },
  welcomeTitle: { fontSize: 26, fontWeight: '700', color: C.text, letterSpacing: -0.3 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 18, paddingVertical: 10,
    backgroundColor: C.bg2, borderWidth: 1, borderColor: C.border, borderRadius: 22,
  },
  msgRow: { alignItems: 'flex-start', maxWidth: '88%' },
  av: {
    width: 30, height: 30, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center',
    marginTop: 2, borderWidth: 1, borderColor: C.border,
  },
  msgCol: { flex: 1, gap: 3 },
  msgName: { fontSize: 10, color: C.text3, paddingHorizontal: 3, letterSpacing: 0.1 },
  bub: {
    padding: 11, paddingHorizontal: 14, borderRadius: 17,
    backgroundColor: C.bg2, borderWidth: 1, borderColor: C.border,
  },
  msgMeta: { fontSize: 10, color: C.text3, paddingHorizontal: 3 },
  thinkBub: {
    flexDirection: 'row', gap: 5,
    padding: 13, paddingHorizontal: 16,
    borderRadius: 17, backgroundColor: C.bg2,
    borderWidth: 1, borderColor: C.border, alignItems: 'center',
  },
  td: { width: 5, height: 5, borderRadius: 3, backgroundColor: C.text3 },
  inpZone: {
    padding: 10, paddingHorizontal: 14,
    paddingBottom: Platform.OS === 'ios' ? 10 : 14,
    backgroundColor: C.bg,
  },
  inpCard: {
    backgroundColor: C.bg2, borderRadius: 22,
    padding: 13, paddingHorizontal: 16,
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 10,
    elevation: 3, borderWidth: 1, borderColor: C.border,
  },
  inpTxt: { fontSize: 15, color: C.text, maxHeight: 110, lineHeight: 22 },
  inpRow: { flexDirection: 'row', alignItems: 'center', marginTop: 9, gap: 6 },
  agTag: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 12, paddingVertical: 5,
    borderRadius: 11, borderWidth: 1, borderColor: C.border2,
  },
  sendBtn: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: C.text, alignItems: 'center', justifyContent: 'center',
  },
  agItem: {
    alignItems: 'center', padding: 14, paddingHorizontal: 20,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  agIco: {
    width: 42, height: 42, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: C.border,
  },
  agName: { fontSize: 15, fontWeight: '600', letterSpacing: -0.1, color: C.text },
  agDesc: { fontSize: 12, color: C.text3, marginTop: 2 },
  chk: {
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: C.text, alignItems: 'center', justifyContent: 'center',
  },
});
