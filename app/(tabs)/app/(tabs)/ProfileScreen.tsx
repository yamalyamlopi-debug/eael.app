import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, StyleSheet, Platform,
} from 'react-native';
import { Colors as C } from '../../constants/colors';
import { PLAT_DATA } from '../../constants/data';
import { Translations, Lang } from '../../constants/translations';
import { Badge } from '../../components/Badge';
import { IBox } from '../../components/IBox';
import { LangToggle } from '../../components/LangToggle';
import { Sheet } from '../../components/Sheet';
import { Icon } from '../../components/Icon';

interface ProfileScreenProps {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ lang, setLang }) => {
  const t = Translations[lang];
  const isAr = lang === 'ar';

  const [shConnect, setShConnect] = useState(false);
  const [shCf, setShCf]           = useState(false);
  const [cfTitle, setCfTitle]     = useState('');
  const [cfUrl, setCfUrl]         = useState('');
  const [cfKey, setCfKey]         = useState('');
  const [cfSuccess, setCfSuccess] = useState(false);

  const handleConnect = () => {
    if (!cfUrl || !cfKey) return;
    setCfSuccess(true);
    setTimeout(() => {
      setShCf(false);
      setCfSuccess(false);
      setCfUrl('');
      setCfKey('');
    }, 1500);
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Avatar + Name ── */}
        <View style={s.header}>
          <View style={s.av}>
            <Text style={{ fontWeight: '700', fontSize: 28, color: '#fff' }}>A</Text>
            <View style={s.avBadge}>
              <Icon name="star" size={10} color="#fff" />
            </View>
          </View>
          <Text style={s.name}>Ayal</Text>
          <Text style={s.email}>ayal@eyal.app</Text>
        </View>

        {/* ── Plan card ── */}
        <View style={[s.card, { marginHorizontal: 16, marginBottom: 10 }]}>
          <View style={[s.row, { flexDirection: isAr ? 'row-reverse' : 'row', borderBottomWidth: 1, borderBottomColor: C.border }]}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: C.text }}>Eyal Pro</Text>
            <TouchableOpacity style={s.upgradeBtn}>
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>{t.upgrade}</Text>
            </TouchableOpacity>
          </View>
          <View style={[s.row, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
            <Text style={s.rowL}>{t.credits}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <Text style={{ fontWeight: '700', fontSize: 14, color: C.text }}>43</Text>
              <Icon name="star" size={12} color="#f5a623" />
            </View>
          </View>
          <View style={[s.row, { flexDirection: isAr ? 'row-reverse' : 'row', borderBottomWidth: 0 }]}>
            <Text style={s.rowL}>n8n · railway.app</Text>
            <Badge text={t.connected} type="green" />
          </View>
        </View>

        {/* ── Connected Platforms ── */}
        <Text style={[s.sectionLabel, { textAlign: isAr ? 'right' : 'left' }]}>
          {t.connectedPlats}
        </Text>
        <View style={[s.card, { marginHorizontal: 16, marginBottom: 10 }]}>
          {/* n8n — already connected */}
          <View style={[s.item, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
            <View style={[s.itemIco, { backgroundColor: '#ea4b71' }]}>
              <Text style={{ color: '#fff', fontWeight: '800', fontSize: 10 }}>n8n</Text>
            </View>
            <Text style={{ fontSize: 15, flex: 1, marginHorizontal: 12, color: C.text }}>
              n8n
            </Text>
            <Badge text={t.active} type="green" />
          </View>

          {/* Add platform */}
          <TouchableOpacity
            style={[s.item, { flexDirection: isAr ? 'row-reverse' : 'row', borderBottomWidth: 0 }]}
            onPress={() => setShConnect(true)}
          >
            <View style={s.itemIco}>
              <Icon name="plug" size={16} color={C.text2} />
            </View>
            <Text style={{ fontSize: 15, flex: 1, marginHorizontal: 12, color: C.text }}>
              {t.addPlatform}
            </Text>
            <Icon name={isAr ? 'chevl' : 'chevr'} size={16} color={C.text3} />
          </TouchableOpacity>
        </View>

        {/* ── Services ── */}
        <Text style={[s.sectionLabel, { textAlign: isAr ? 'right' : 'left' }]}>
          {t.services}
        </Text>
        <View style={[s.card, { marginHorizontal: 16, marginBottom: 10 }]}>
          {[
            ['bolt',  t.workflows],
            ['hook',  'Webhooks'],
            ['robot', t.aiAgents],
            ['plug',  t.connectors],
          ].map(([ic, label], i, arr) => (
            <TouchableOpacity
              key={i}
              style={[
                s.item,
                { flexDirection: isAr ? 'row-reverse' : 'row' },
                i === arr.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View style={s.itemIco}>
                <Icon name={ic} size={16} color={C.text2} />
              </View>
              <Text style={{ fontSize: 15, flex: 1, marginHorizontal: 12, color: C.text }}>
                {label}
              </Text>
              <Icon name={isAr ? 'chevl' : 'chevr'} size={16} color={C.text3} />
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Settings ── */}
        <Text style={[s.sectionLabel, { textAlign: isAr ? 'right' : 'left' }]}>
          {t.settings}
        </Text>
        <View style={[s.card, { marginHorizontal: 16, marginBottom: 10 }]}>
          {/* Language */}
          <View style={[s.item, { flexDirection: isAr ? 'row-reverse' : 'row' }]}>
            <View style={s.itemIco}>
              <Icon name="globe" size={16} color={C.text2} />
            </View>
            <Text style={{ fontSize: 15, flex: 1, marginHorizontal: 12, color: C.text }}>
              {t.language}
            </Text>
            <LangToggle lang={lang} onChange={setLang} />
          </View>

          {[
            ['lock', t.security],
            ['set',  t.general],
            ['out',  t.signOut],
          ].map(([ic, label], i, arr) => (
            <TouchableOpacity
              key={i}
              style={[
                s.item,
                { flexDirection: isAr ? 'row-reverse' : 'row' },
                i === arr.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View style={s.itemIco}>
                <Icon name={ic} size={16} color={C.text2} />
              </View>
              <Text style={{ fontSize: 15, flex: 1, marginHorizontal: 12, color: C.text }}>
                {label}
              </Text>
              <Icon name={isAr ? 'chevl' : 'chevr'} size={16} color={C.text3} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* ── Platform list sheet ── */}
      <Sheet visible={shConnect} onClose={() => setShConnect(false)} title={t.connectPlatform}>
        <ScrollView>
          {PLAT_DATA.map((p, i) => (
            <TouchableOpacity
              key={i}
              style={[
                s.platItem,
                { flexDirection: isAr ? 'row-reverse' : 'row' },
                i === PLAT_DATA.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={() => {
                setShConnect(false);
                setCfTitle(t.platNames[i]);
                setTimeout(() => setShCf(true), 260);
              }}
            >
              <View style={[s.platIco, { backgroundColor: p.bg }]}>
                <Icon name={p.icon} size={20} color={p.col} />
              </View>
              <View style={{ flex: 1, marginHorizontal: 12 }}>
                <Text style={[s.platName, { textAlign: isAr ? 'right' : 'left' }]}>
                  {t.platNames[i]}
                </Text>
                <Text style={[s.platDesc, { textAlign: isAr ? 'right' : 'left' }]}>
                  {t.platDescs[i]}
                </Text>
              </View>
              <Icon name={isAr ? 'chevl' : 'chevr'} size={16} color={C.text3} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Sheet>

      {/* ── Connect form sheet ── */}
      <Sheet
        visible={shCf}
        onClose={() => { setShCf(false); setCfUrl(''); setCfKey(''); }}
        title={`Connect ${cfTitle}`}
      >
        <View style={{ padding: 20 }}>
          {/* URL */}
          <Text style={[s.cfLabel, { textAlign: isAr ? 'right' : 'left' }]}>
            {t.platformUrl}
          </Text>
          <TextInput
            style={[s.cfInput, { textAlign: isAr ? 'right' : 'left' }]}
            placeholder="https://your-n8n.railway.app"
            placeholderTextColor={C.text3}
            value={cfUrl}
            onChangeText={setCfUrl}
            autoCapitalize="none"
            keyboardType="url"
          />
          <Text style={[s.cfHint, { textAlign: isAr ? 'right' : 'left' }]}>
            {t.urlHint}
          </Text>

          {/* API Key */}
          <Text style={[s.cfLabel, { textAlign: isAr ? 'right' : 'left' }]}>
            {t.apiKey}
          </Text>
          <TextInput
            style={[s.cfInput, { textAlign: isAr ? 'right' : 'left' }]}
            placeholder="••••••••••••••••"
            placeholderTextColor={C.text3}
            value={cfKey}
            onChangeText={setCfKey}
            secureTextEntry
          />
          <Text style={[s.cfHint, { textAlign: isAr ? 'right' : 'left' }]}>
            {t.keyHint}
          </Text>

          {/* Connect button */}
          <TouchableOpacity
            style={[s.btnP, cfSuccess && { backgroundColor: C.green }]}
            onPress={handleConnect}
          >
            {cfSuccess
              ? <Icon name="check" size={18} color="#fff" />
              : <Text style={s.btnPTxt}>{t.connect}</Text>
            }
          </TouchableOpacity>
        </View>
      </Sheet>
    </View>
  );
};

const s = StyleSheet.create({
  header: {
    alignItems: 'center', gap: 8,
    padding: 20, paddingBottom: 18,
  },
  av: {
    width: 70, height: 70, borderRadius: 35,
    backgroundColor: '#e8691a',
    alignItems: 'center', justifyContent: 'center', position: 'relative',
  },
  avBadge: {
    position: 'absolute', bottom: 1, left: 1,
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: C.text, borderWidth: 2.5, borderColor: C.bg,
    alignItems: 'center', justifyContent: 'center',
  },
  name: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3, color: C.text },
  email: { fontSize: 13, color: C.text2 },
  card: {
    backgroundColor: C.bg2, borderRadius: 20,
    borderWidth: 1, borderColor: C.border, overflow: 'hidden',
  },
  row: {
    alignItems: 'center', justifyContent: 'space-between',
    padding: 13, paddingHorizontal: 16,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  rowL: { fontSize: 14, color: C.text2 },
  upgradeBtn: {
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 10, backgroundColor: C.text,
  },
  sectionLabel: {
    fontSize: 11, fontWeight: '600', color: C.text3,
    letterSpacing: 0.7, textTransform: 'uppercase',
    paddingHorizontal: 20, paddingTop: 14, paddingBottom: 6,
  },
  item: {
    alignItems: 'center', padding: 14, paddingHorizontal: 18,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  itemIco: {
    width: 30, height: 30, borderRadius: 8,
    backgroundColor: C.bg3, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: C.border,
  },
  platItem: {
    alignItems: 'center', padding: 14, paddingHorizontal: 16,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  platIco: {
    width: 44, height: 44, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  platName: { fontSize: 14, fontWeight: '600', letterSpacing: -0.1, color: C.text },
  platDesc: { fontSize: 11, color: C.text3, marginTop: 2 },
  cfLabel: {
    fontSize: 12, fontWeight: '600', color: C.text2,
    marginBottom: 6, letterSpacing: 0.1,
  },
  cfInput: {
    width: '100%', padding: 12, paddingHorizontal: 14,
    borderRadius: 12, borderWidth: 1, borderColor: C.border2,
    backgroundColor: C.bg4, fontSize: 14, color: C.text, marginBottom: 6,
  },
  cfHint: { fontSize: 11, color: C.text3, marginBottom: 16, lineHeight: 16 },
  btnP: {
    backgroundColor: C.text, borderRadius: 14,
    padding: 14, alignItems: 'center',
  },
  btnPTxt: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
