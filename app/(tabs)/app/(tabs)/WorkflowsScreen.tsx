import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Dimensions,
} from 'react-native';
import { Colors as C } from '../../constants/colors';
import { WF_DATA, QUICK_DATA, WF_NODES } from '../../constants/data';
import { Translations, Lang } from '../../constants/translations';
import { Badge } from '../../components/Badge';
import { IBox } from '../../components/IBox';
import { Toggle } from '../../components/Toggle';
import { Sheet } from '../../components/Sheet';
import { Icon } from '../../components/Icon';

const { width: W } = Dimensions.get('window');

interface WorkflowsScreenProps {
  lang: Lang;
  onOpenChat: () => void;
  onStartBuild: (key: string, idx: number) => void;
}

export const WorkflowsScreen: React.FC<WorkflowsScreenProps> = ({
  lang,
  onOpenChat,
  onStartBuild,
}) => {
  const t = Translations[lang];
  const isAr = lang === 'ar';

  const [toggles, setToggles] = useState([true, true, false, false]);
  const [selectedWf, setSelectedWf] = useState<string | null>(null);

  const wf = selectedWf ? WF_DATA.find(w => w.key === selectedWf) : null;
  const wfIdx = wf ? WF_DATA.indexOf(wf) : -1;

  return (
    <View style={{ flex: 1 }}>
      {/* ── Topbar ── */}
      <View style={[s.topbar, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
        <View>
          <Text style={[s.title, { textAlign: isAr ? 'right' : 'left' }]}>
            {t.workflows}
          </Text>
          <Text style={[s.sub, { textAlign: isAr ? 'right' : 'left' }]}>
            {t.connectedTo}
          </Text>
        </View>
        <TouchableOpacity
          style={s.addBtn}
          onPress={() => onStartBuild('chat', 0)}
          activeOpacity={0.8}
        >
          <Icon name="plus" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Quick Build ── */}
        <View style={{ padding: 16, paddingBottom: 8 }}>
          <Text style={[s.sectionLabel, { textAlign: isAr ? 'right' : 'left' }]}>
            {t.quickBuild}
          </Text>
          <View style={s.quickGrid}>
            {QUICK_DATA.slice(0, 4).map((q, i) => (
              <TouchableOpacity
                key={q.key}
                style={s.quickCard}
                activeOpacity={0.7}
                onPress={() => onStartBuild(q.key, i)}
              >
                <View style={{ marginBottom: 10 }}>
                  <IBox icon={q.icon} bg={q.bg} col={C.text2} size={34} radius={9} />
                </View>
                <Text style={[s.quickName, { textAlign: isAr ? 'right' : 'left' }]}>
                  {t.quickNames[i]}
                </Text>
                <Text style={[s.quickDesc, { textAlign: isAr ? 'right' : 'left' }]}>
                  {t.quickDescs[i]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── My Workflows ── */}
        <View style={[s.secH, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
          <Text style={s.secT}>{t.myWorkflows}</Text>
        </View>

        <View style={[s.card, { marginHorizontal: 16, marginBottom: 24 }]}>
          {WF_DATA.map((w, i) => (
            <TouchableOpacity
              key={w.key}
              style={[
                s.wfItem,
                { flexDirection: isAr ? 'row-reverse' : 'row' },
                i === WF_DATA.length - 1 && { borderBottomWidth: 0 },
              ]}
              activeOpacity={0.7}
              onPress={() => setSelectedWf(w.key)}
            >
              <IBox icon={w.icon} bg={w.bg} col={w.col} size={44} radius={12} />
              <View style={{ flex: 1, marginHorizontal: 12 }}>
                <Text style={[s.wfName, { textAlign: isAr ? 'right' : 'left' }]}>
                  {t.wfNames[i]}
                </Text>
                <Text style={[s.wfMeta, { textAlign: isAr ? 'right' : 'left' }]}>
                  {t.wfMetas[i]}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 7 }}>
                <Toggle
                  value={toggles[i]}
                  onChange={v =>
                    setToggles(prev => prev.map((x, j) => (j === i ? v : x)))
                  }
                />
                <Badge text={t.wfBadge[i]} type={w.badge} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>

      {/* ── WF Detail Sheet ── */}
      <Sheet
        visible={!!selectedWf}
        onClose={() => setSelectedWf(null)}
        title={wf ? t.wfNames[wfIdx] : ''}
      >
        {wf && (
          <View>
            {/* Header */}
            <View style={[s.wfdH, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
              <IBox icon={wf.icon} bg={wf.bg} col={wf.col} size={52} radius={14} />
              <View style={{ flex: 1, marginHorizontal: 12 }}>
                <Text style={[s.wfdName, { textAlign: isAr ? 'right' : 'left' }]}>
                  {t.wfNames[wfIdx]}
                </Text>
                <Text style={[s.wfdId, { textAlign: isAr ? 'right' : 'left' }]}>
                  wf_00{wfIdx + 1} · n8n
                </Text>
              </View>
              <Badge text={t.wfBadge[wfIdx]} type={wf.badge} />
            </View>

            {/* Nodes */}
            <View style={{ padding: 16, gap: 8 }}>
              {(WF_NODES[wf.key] || []).map((node, ni, arr) => (
                <View key={ni}>
                  <View style={[s.node, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
                    <IBox icon={node.icon} bg={C.bg3} col={C.text2} size={28} radius={7} />
                    <View style={{ flex: 1, marginHorizontal: 10 }}>
                      <Text style={[s.nodeName, { textAlign: isAr ? 'right' : 'left' }]}>
                        {node.n}
                      </Text>
                      <Text style={[s.nodeType, { textAlign: isAr ? 'right' : 'left' }]}>
                        {node.t}
                      </Text>
                    </View>
                  </View>
                  {ni < arr.length - 1 && (
                    <View style={{ alignItems: 'center', marginVertical: 2 }}>
                      <Icon name="arrd" size={14} color={C.text3} />
                    </View>
                  )}
                </View>
              ))}
            </View>

            {/* Buttons */}
            <View style={{ flexDirection: 'row', gap: 10, padding: 16, paddingTop: 4 }}>
              <TouchableOpacity
                style={[s.btnP, { flex: 1 }]}
                onPress={() => { setSelectedWf(null); onOpenChat(); }}
              >
                <Text style={s.btnPTxt}>{t.openInChat}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[s.btnS, { flex: 1 }]}
                onPress={() => setSelectedWf(null)}
              >
                <Text style={s.btnSTxt}>{t.close}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Sheet>
    </View>
  );
};

const s = StyleSheet.create({
  topbar: {
    paddingHorizontal: 20, paddingTop: 6, paddingBottom: 14,
    backgroundColor: C.bg, alignItems: 'center', justifyContent: 'space-between',
  },
  title: { fontSize: 26, fontWeight: '700', letterSpacing: -0.3, color: C.text },
  sub: { fontSize: 12, color: C.text3, marginTop: 2 },
  addBtn: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: C.text, alignItems: 'center', justifyContent: 'center',
  },
  sectionLabel: {
    fontSize: 11, fontWeight: '600', color: C.text3,
    letterSpacing: 0.7, textTransform: 'uppercase', marginBottom: 10,
  },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  quickCard: {
    width: (W - 42) / 2,
    backgroundColor: C.bg2, borderRadius: 16, borderWidth: 1,
    borderColor: C.border, padding: 14,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 3, elevation: 1,
  },
  quickName: { fontSize: 13, fontWeight: '600', marginBottom: 3, letterSpacing: -0.1, color: C.text },
  quickDesc: { fontSize: 11, color: C.text3, lineHeight: 16 },
  secH: {
    paddingHorizontal: 20, paddingVertical: 4,
    marginBottom: 10, alignItems: 'center', justifyContent: 'space-between',
  },
  secT: { fontSize: 17, fontWeight: '600', letterSpacing: -0.3, color: C.text },
  card: {
    backgroundColor: C.bg2, borderRadius: 20,
    borderWidth: 1, borderColor: C.border, overflow: 'hidden',
  },
  wfItem: {
    alignItems: 'center', padding: 13, paddingHorizontal: 16,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  wfName: { fontSize: 14, fontWeight: '600', letterSpacing: -0.1, color: C.text },
  wfMeta: { fontSize: 11, color: C.text3, marginTop: 3 },
  wfdH: {
    flexDirection: 'row', alignItems: 'center',
    padding: 20, paddingTop: 4, paddingBottom: 16,
    borderBottomWidth: 1, borderBottomColor: C.border, gap: 14,
  },
  wfdName: { fontSize: 17, fontWeight: '700', letterSpacing: -0.2, color: C.text },
  wfdId: { fontSize: 11, color: C.text3, marginTop: 3 },
  node: {
    alignItems: 'center', padding: 11, paddingHorizontal: 13,
    backgroundColor: C.bg4, borderRadius: 12, borderWidth: 1, borderColor: C.border,
  },
  nodeName: { fontSize: 13, fontWeight: '600', color: C.text },
  nodeType: { fontSize: 11, color: C.text3, marginTop: 1 },
  btnP: {
    backgroundColor: C.text, borderRadius: 14,
    padding: 14, alignItems: 'center',
  },
  btnPTxt: { color: '#fff', fontWeight: '700', fontSize: 14 },
  btnS: {
    backgroundColor: C.bg3, borderRadius: 14,
    padding: 14, alignItems: 'center',
  },
  btnSTxt: { color: C.text, fontWeight: '700', fontSize: 14 },
});
