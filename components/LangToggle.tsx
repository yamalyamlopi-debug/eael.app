import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors as C } from '../constants/colors';
import { Lang } from '../constants/translations';

interface LangToggleProps {
  lang: Lang;
  onChange: (l: Lang) => void;
}

export const LangToggle: React.FC<LangToggleProps> = ({ lang, onChange }) => (
  <View style={s.wrap}>
    {(['en', 'ar'] as Lang[]).map((l) => (
      <TouchableOpacity
        key={l}
        style={[s.btn, lang === l && s.btnOn]}
        onPress={() => onChange(l)}
      >
        <Text style={[s.txt, lang === l && s.txtOn]}>
          {l === 'en' ? 'EN' : 'ع'}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
);

const s = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: C.bg3,
    borderRadius: 10,
    padding: 3,
    gap: 2,
    borderWidth: 1,
    borderColor: C.border,
  },
  btn: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 7,
  },
  btnOn: {
    backgroundColor: C.bg2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  txt: {
    fontSize: 12,
    fontWeight: '600',
    color: C.text2,
  },
  txtOn: {
    color: C.text,
  },
});
